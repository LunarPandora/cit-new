# CIT public website — revised experience direction

Revision 3. Date: 12 December 2026. Status: **approved as the experience
direction on 12 December 2026. Nothing built, nothing deployed.**

Approval covers the direction and the decisions D10 and D12–D16. It does not
approve a prototype and does not authorize implementation. D11 stays open.
Section 13.7 records the three approval levels.

Revision 3 is revision 2 with five corrections, A to E, from the review of
12 December 2026. The correction log is section 2.1. The corrections remove
ambiguities and internal inconsistencies. They do not change the experience
direction, add a decision, or close an open one.

This document replaces revision 1. It keeps its scope and its argument, and it
answers the seven review points. It does not change the content architecture.
`docs/FOUNDATION.md` still treats two parts as superseded: section 4 (the entry
model) and section 7.4 (what happens to the built Threshold). In revision 3 it
also carries two dated notes, one under section 4 and one under section 6 rule
9. They point here and change no decision. Every other decision in
`FOUNDATION.md` stands, including the destination inventory, the canonical
rule, the audience model, the gaps, and D2–D8.

---

## 1. How to read this document

Five labels are used throughout. Each one tells you what you may do with the
statement next to it.

| Label | Meaning | Who acts |
| --- | --- | --- |
| **Approved** | Agreed in the review of 12 December 2026, or already fixed by `FOUNDATION.md`. | Nobody. It is the ground. |
| **Proposed** | A recommendation this document made before approval. Its status is now in 13.2. | — |
| **Open** | A question this document does not close, on purpose. | You, with CIT. |
| **Verify** | A fact that must come from CIT before it is published. | CIT Communications. |
| **Dependency** | Work that cannot finish until a photograph or a permission arrives. | CIT Communications and the design team. |

Section 13 is the full register. If you read only one section, read that one.

### What this document answers

| Review point | Where it is answered |
| --- | --- |
| 1. Audiences and intentions are two dimensions | Section 3 |
| 2. The institutional introduction and the facts behind it | Section 4 |
| 3. The transition into Part 5, and the five ways in | Sections 5 and 6 |
| 4. Photography: what can proceed now, what must wait | Section 8 |
| 5. Stronger usability validation | Section 10 |
| 6. Photographic continuity as an exploration | Section 9 |
| 7. A decision-ready document | Sections 1, 12 and 13 |
| Corrections A–E, revision 3 | Section 2.1, and the consistency check in section 14 |

---

## 2. What changed, and why

### 2.1 Revision 3: the five corrections

| # | Correction | What changed | Where | Why |
| --- | --- | --- | --- | --- |
| A | Four versus six starting points | The count is provisional everywhere. The four audience groups are stated as a different count from the starting points. Four-item lists are marked as provisional examples. | 3.3, 3.5, 5, 6, 11.3, 13.2 | D11 was open, but several sections read as if four had been decided. |
| B | Destination duplication | The rule now separates a repeated label from a contextual description of the same destination. One worked example. | 6.2 | The old rule could be read as banning a task wording that leads to a destination already named. |
| C | Mobile shortcut access | Direct access is stated as the guarantee. Permanent visibility in the 390 px header is stated as a choice the guarantee does not require. | 6.1, 6.3 | 6.1 promised four destinations on every page; 6.3 put three of them in the Menu. |
| D | Validation thresholds | Every threshold now says whether it is applied per audience group or pooled. The direction-change table follows the method. | 10.4, 10.5, 10.7 | "Fewer than 4 of 5" did not say whose five. |
| E | Session duration | A pilot session before recruitment is specified, with what it must establish and what it may change. The eight tasks stay. | 10.1, 10.6 | Eight tasks, think-aloud, ratings and follow-up questions may not fit in 20–25 minutes. |

The document now uses **D11** for the starting-point count throughout.
`FOUNDATION.md` records the same question as **D1**. Section 13.2 says so.
Neither label is a new decision.

### 2.2 What changed in revision 2 (since revision 1)

1. **Audiences and intentions are now separate.** The six reasons are no longer
   described as children of four doors. They are a shared set of tasks, and each
   starting point orders that set for one audience. Section 3.
2. **The institutional description is corrected.** "Christian research
   university" is not CIT's approved wording. The programme count is contested
   by CIT's own pages. "Campus entrance" is removed. Section 4.
3. **Part 5 is defined as a narrative turn, not a module.** It has a written
   transition, a fixed shape, and a list of things it may not contain.
   Section 5.
4. **Five ways in now have five jobs.** Header shortcuts, starting points,
   common tasks, directory and search are separated, and the duplication is
   bounded by a rule. Section 6.
5. **The photography work is split in two.** Type, composition, hierarchy and
   responsive behaviour proceed now. Photography-led sections wait for files
   and consent. Section 8.
6. **The validation plan measures completion, time, errors, confidence and
   understanding.** Clicks are no longer a measure. Section 10.
7. **Photographic continuity is explored as a thread, not a template.**
   Section 9.
8. **One earlier claim was wrong and is corrected.** The 88.8% employment
   figure, the 44.4k sqm land area and the hall capacities are published by CIT
   itself. Revision 1 called them unverified. They are dated by nothing and
   sourced by nobody, which is a different problem. Section 4.4.

---

## 3. Two dimensions: audiences and intentions

**Approved in principle by the review.** This section records the principle and
its consequences. It does not change the content model.

### 3.1 The two dimensions

| Dimension | Question it answers | What it is not |
| --- | --- | --- |
| **Audience** | Who may need this information? | Not a permission level. Not a filter. Not a journey. |
| **Intention** | What does the visitor want to do? | Not a property of one audience. Not a second menu of pages. |

A record can serve several audiences. "Costs" serves future students, parents,
current students who are planning a semester, and institutional visitors who
compare fees. "Visit" serves future students, parents and institutional guests.
A programme page serves future students, parents and institutional visitors.

The relation is many-to-many in both directions: one record, several audiences;
one audience, many intentions; one intention, several audiences.

### 3.2 What the content model already does

No change is needed, and none is proposed.

- Every content record carries an `audiences` array, not a single owner. The
  model already holds the many-to-many relation.
- Each pathway orders *the same canonical records*. It does not own them.
- The same intention appears under more than one starting point today. "Know
  what it costs" is an intention of the future-student pathway and "Plan the
  cost" is an intention of the parent pathway. Both point at `costs`.
- `/directory` and `/search` are built from `publicDirectory()`, which ignores
  the pathways completely.

This is the architecture the review asks us to preserve. It is already there.

### 3.3 What the interface may do

- Present the starting points **alongside** a set of common tasks. The visitor
  may take either, or neither. The number of starting points is D11, and it is
  still open (3.5).
- Change the **order**, the **framing** and the **next step** for a chosen
  audience. Nothing else.
- Let a visitor change starting point from any page, or ignore it entirely.
- Show the same task under two starting points, in the visitor's own words.

### 3.4 What the interface may not do

- Nest intentions exclusively inside audiences. A visitor who picks "parent"
  must not be sent to a parent-only copy of "Costs".
- Hide a record because it "belongs" to another audience.
- Copy a record into a pathway. One canonical page, many routes.
- Ask for an audience before showing any institutional content. That is the
  first half of the governing idea.

### 3.5 Status of D11: the starting-point count

**Open.** The review asks us not to close it early, and there is no evidence yet
that would close it.

- **Two different counts.** The audience model has **four groups**: future
  student, parent or guardian, current student, institutional or external
  visitor. The starting-point system has **four or six entries** (D11). A
  starting point is a way into the page. It is not an audience. Do not read one
  count as the other.
- **Both counts fit the model.** The count changes how Part 5 is composed. It
  does not change how content relates. A record serves the same audiences either
  way, and no content is hidden either way.
- **Every "four" in this document is provisional** until D11 is decided. Where a
  section shows four items, it shows an example of the shape, not the approved
  list.
- **The prototype can compare both.** Four and six are two values of one
  composition parameter in Part 5. Neither value changes the audience model, the
  canonical records, the five surfaces or the directory. If you want the
  comparison, the prototype runs both variants on the same page template.

---

## 4. The institutional introduction, corrected

The review asks for the exact description, the exact programme count, the
location, and the difference between Menara Calvin and the planned BSD campus.
I checked CIT's own pages on 12 December 2026. Three of the four claims in
revision 1 do not survive.

### 4.1 The proposed sentence, and why it changes

Revision 1 said: *"a Christian research university in Kemayoran, Jakarta, with
nine undergraduate programmes."*

| Claim | Finding | Status |
| --- | --- | --- |
| "Christian research university" | CIT's own words are **"perguruan tinggi Kristen Reformed"** — a Reformed Christian higher education institution — and **"institusi perguruan tinggi berbasiskan riset"** — a research-based higher education institution. No CIT page in English calls itself a university. "University" appears only in social handles (`calvinuniv`) and, wrongly, in the lettering on one BSD render. | **Do not publish "university".** Approved, D16. |
| "Nine undergraduate programmes" | CIT's own pages disagree. The admissions site lists **ten** programmes, including Computational Biology (CBIO). The Undergraduate Program page lists **nine**, without CBIO. The site menu lists ten on some pages and nine on others. | **Verify V1 with CIT.** Do not print a number until CIT answers. |
| "in Kemayoran, Jakarta" | Correct. The published address is Menara Calvin Lt. 8, RMCI, Jl. Industri Blok B14 Kav. 1, Kemayoran, Jakarta Pusat 10610. | Accurate. |
| "campus entrance, globe sculpture, steps" | The photographs show the forecourt of the **RMCI complex**, with the glass tower and the globe sculpture. CIT's academic space is on the **eighth floor** of Menara Calvin. The forecourt is the entrance to the complex, not a campus gate. | **Rewrite.** See 4.2. |

### 4.2 Menara Calvin and the planned BSD campus

These are two different places with two different statuses. The site must never
blur them.

| | Menara Calvin, Kemayoran | Planned campus, BSD |
| --- | --- | --- |
| Status | **In use now.** | **Planned. Not built.** |
| What it is | A glass tower in the RMCI complex. CIT occupies the eighth floor. The complex holds the chapel, Aula Simfonia Jakarta and Galeria Sophilia. CIT publishes the dormitory and dining hall as part of its campus (V2). | 4.4 hectares (44.4k sqm) of land at Jl. Letnan Sutopo Lot. E.9 Kav. A2, BSD, Tangerang Selatan, Banten. |
| Published facts | Address; floor; Aula Simfonia 1,400 seats; Galeria Sophilia, two floors, six periods; dormitory required for the first two semesters, inside the campus, guarded 24×7. | Land area; teaching and research laboratories; a 3,000-seat hall; a dormitory for 3,000 students; an opera house. All from the admissions site. |
| What may be shown | Real photographs. | Labelled renders only, marked "architectural render, planned campus". Never as an existing facility. Never with the wrong name. |
| What must not be said | "Campus gate". "Our campus building" as if CIT owned the tower. | "Our campus", "our hall", "our dormitory" in the present tense. |

This matters. A parent who reads "3,000-seat hall" and then visits an eighth
floor will not trust the next number.

### 4.3 The corrected copy for Part 1

**Approved wording (D16). Subject to V1.**

> **Calvin Institute of Technology**
> A Reformed Christian institution of higher education in Kemayoran, Jakarta.
> CIT teaches technology and business through a Reformed Liberal Arts
> Curriculum, and researches from the first semester.

Then one line of place, in smaller type:

> On the eighth floor of Menara Calvin, in the RMCI complex. A campus is planned
> in BSD.

Why this version:

- Every phrase is CIT's own wording or the published address.
- It states the academic model without a programme count, so V1 cannot make it
  wrong.
- It names the unusual place honestly, as a fact rather than an apology.
- It separates what exists from what is planned in one short clause.

D16 is settled. The site uses "A Reformed Christian institution of higher
education in Kemayoran, Jakarta." It does not use "university". If CIT later
confirms that word as approved positioning, the change is one word, not a
redesign. Until then, the sentence above is the approved one.

### 4.4 Facts, sources and their real status

| Fact | Published by | Status |
| --- | --- | --- |
| Two faculties: Science and Technology; Business, Management and Humanities | CIT admissions site | Verified. |
| Reformed Liberal Arts Curriculum | CIT site | Verified. |
| Research from the first semester; CRC founded 2026; five research groups | CIT admissions site | Verified. |
| Rp24.75bn in industry research grants | CIT admissions site | Verified as published. |
| Rp30m Student Research Fellowship | CIT admissions site | Verified as published. |
| 88.8% employed within six months, average of the last three cohorts | CIT "What and Why CIT" | **Published by CIT.** No cohort years, no method, no date. Attribute it, or leave it out. |
| 44.4k sqm (4.4 ha) in BSD | CIT home page and admissions site | **Published by CIT.** It is land, not a building. |
| Aula Simfonia Jakarta, 1,400 seats | CIT "Life at Calvin" | Verified. Revision 1 recorded a 1,200-seat hall. No 1,200 figure appears in CIT's copy; the 3,000-seat hall belongs to the planned campus. |
| 3,000-seat hall, 3,000-student dormitory | CIT admissions site | Published, **planned campus only**. |
| Programme count: 9 or 10 | CIT's own pages, both | **Contested. Verify V1.** |
| Where the dormitory sits, relative to Menara Calvin | CIT says "inside the CIT campus" | **Verify V2.** The prototype must not imply a building CIT does not have. |

---

## 5. The home page: six parts, six jobs

The order is unchanged from revision 1 and from the brief. What changes here is
the copy for Part 1 (section 4.3) and the definition of Part 5 (below).

| Part | Job | Lead element | Photograph |
| --- | --- | --- | --- |
| 1. Place and name | Say what this is and where it is | One wide photograph | The tower forecourt |
| 2. What CIT holds to | State the belief, in CIT's words | Large type | None |
| 3. How learning works | Show the academic model with evidence | Ruled evidence list | Laboratory teaching |
| 4. Life here | Show what it is like to be a student | One full-bleed photograph | Community |
| 5. What brings you here | Turn from the institution to the visitor | The maroon field | None |
| 6. Recent stories, next step | Show the institution alive, then close | Dated list | Two small, dated |

Each part has a different composition, a different amount of air and a
different relationship between image and text. No part repeats another part's
composition. That rule is unchanged, and section 11 keeps it.

### Part 5 — the turn, defined

The review is right that this is the hinge of the design. If it reads as a
navigation module dropped into a story, the page has two subjects and no
argument. It is therefore specified as a **narrative transition**: the moment
the institution stops describing itself and hands over.

**What it is**

- A full-bleed maroon field that breaks the page's margins. It is the only
  maroon field on the page, and the only full-bleed colour block.
- It begins with a closing line for Part 4, in white, set as running text. Not a
  heading. Example: *"That is the place, the belief and the work. What brings
  you here?"* The question is the second sentence of a transition, not a banner.
- Then the starting points, in the visitor's voice, one line each, in descending
  type size. No icons. No cards. No borders. No shadows. **Four or six: D11 is
  open.** The composition holds either count. Four lines are the current
  example, not the decision.
- Then one neutral line, in body size: *"In a hurry: Costs · Visit · Apply ·
  Contact. Or see every page."*
- Then nothing. No logo, no decorative rule, no second colour.

**What it is not**

- Not a panel that opens over the page.
- Not a grid of equal tiles.
- Not a second copy of the header. The header stays visible above it; that is
  the point. The task line is a reminder for the visitor who has read to here,
  not a replacement for the shortcut.
- Not an animated reveal. The field arrives with the scroll like any other part.

**How it behaves**

- Choosing a starting point opens its intentions in place, in the tested tablist
  pattern. The page does not move. Focus moves into the panel.
- The panel shows four to six intentions in the visitor's words, with one line
  each. It never shows a page title where a task would do.
- The panel has one visible way out that is not a page: "Change starting point".
- Nothing is hidden. A visitor who never opens a panel can still reach every
  page from the header, the task line, the directory and the footer.

**Why the transition works**

The page's rhythm is paper, photograph, paper, photograph, **maroon**, paper.
The colour change marks the change of subject. The reader feels the page turn
from "who we are" to "what you want" before reading a single label. That is what
separates a transition from a module: the module could be lifted out and the
page would still make sense. This cannot be lifted out.

---

## 6. Five ways in, five jobs

The review asks for the responsibilities of the header, the starting points, the
common tasks, the directory and the search. They are five surfaces with five
different promises. The rule that keeps them from duplicating each other is at
the end of this section.

| Surface | The visitor's thought | Job | Contains | Never does |
| --- | --- | --- | --- | --- |
| **Header shortcuts** | "I know what I want." | Guarantee four destinations from every page, at every width | Apply · Costs · Visit · Contact, plus Search and Menu | Explain, group, or grow into a site map |
| **Audience starting points** (Part 5) | "I know who I am." | Choose the order and framing in which the institution is met | Four or six lines (D11, open), each opening four to six intentions | Hide content, filter results, or ask a second question |
| **Common tasks** (Part 5, one line) | "I don't fit a label." | Catch the visitor who has read the page and wants one thing | Four labels and one link to the directory | Carry descriptions, icons, or more than four items |
| **Directory** | "Show me everything." | Prove that nothing is hidden | Every canonical destination, grouped, no icons | Reorder itself by audience, or require a choice first |
| **Search** | "I know the word." | Reach a page by its name or an alias | Titles, aliases, topics | Rank by audience, or require a starting point |

### 6.1 Why the header repeats the task line

It is intentional, and it is bounded.

- The header answers "I want it now, from here". It is the fail-safe for the
  visitor who never scrolls. The usability finding was about visibility, not
  about position.
- The task line in Part 5 answers "I have read all this, and I still just want
  the fee". It saves a scroll back to the top.
- The two carry the same four labels because they are the same four
  destinations. A different label in each place would be a second vocabulary,
  and a second vocabulary is what makes a site feel assembled.

**Direct access is the guarantee. Permanent visibility is not.** The four
destinations must be reachable from every page, without a starting point and
without a scroll past Part 5. That guarantee does not need four buttons in a
390 px header, where they crowd the logo, Apply and Search. Section 6.3 sets
the arrangement. If a destination is one tap into a Menu group that opens from
the header on every page, the guarantee is met.

### 6.2 The duplication rule

> **The rule.** In the page's main reading sequence, a canonical destination's
> **title** appears at most twice as a navigation label: once in the header,
> once in the Part 5 task line. It does not appear a third time as a label
> between them.

The rule is about repeated labels in one reading sequence. It is not a rule
against describing the same destination in the visitor's words. Three things are
therefore allowed, and are not duplication:

- **The header and the Part 5 task line carry the same four destinations.** That
  is bounded repetition with one purpose: the shortcut at the top, the reminder
  where the page turns. Same labels, two positions, no third.
- **A starting-point panel describes a task, not a page.** "Know what it costs"
  and "Plan the cost" are two tasks that lead to one destination. Neither
  repeats its title. Task wording says what the visitor wants. It is not a
  second name for the page.
- **The directory, search, the footer and links inside prose are separate
  mechanisms.** They list the canonical title as often as their job needs,
  because their job is the complete set or the exact word. The rule does not
  govern them. Their own rules stay in 11.1 and in `FOUNDATION.md` section 2.1.

**One example: the tuition destination.**

| Place | What it says | Allowed |
| --- | --- | --- |
| Header, 1440 px | "Costs" | Yes — label 1 |
| Part 5, future-student panel | "Know what it costs →" | Yes — a task, not a title |
| Part 5, parent panel | "Plan the cost →" | Yes — a second task, same destination |
| Part 5, common-task line | "Costs" | Yes — label 2 |
| Part 3, inside a sentence | "…see what a year costs" | Yes — prose link, not a label |
| Any heading between the header and Part 5 reading "Tuition & Scholarships" | "Tuition & Scholarships" | **No** — a third printed label in the main reading |
| Directory, grouped under its group name | "Tuition & Scholarships" | Yes — separate mechanism, canonical title |
| Search result | "Tuition & Scholarships" | Yes — separate mechanism, canonical title |

The tuition page therefore has seven routes to it and two printed labels in the
main reading. That is the intended ratio: routes are cheap, labels are rationed.

### 6.3 At 390 px

The guarantee in 6.1 holds at 390 px. Two kinds of access meet it. Four
permanently visible buttons are not needed.

| Surface | What the visitor sees |
| --- | --- |
| Header | Logo, Apply and Search are directly visible and directly actionable. |
| Menu, first group | Costs, Visit and Contact, above the site index and above the starting points. |
| Starting points | One open at a time. The list never exceeds six lines (D11). |
| Task line | One wrapped line, not a horizontal scroller. |
| Directory and search | One link each. Search is one tap from the header on every page. |

**What this means, stated plainly.**

- Apply and Search keep their direct header visibility. This does not change.
- Costs, Visit and Contact are one tap into the Menu's first group, and the Menu
  opens from the header on every page. They are therefore two taps from any
  page, which is the requirement.
- Nothing becomes unreachable, and no destination needs a scroll past Part 5.
- **No second mobile navigation system is added.** The Menu is the disclosure the
  site already uses. This correction only fixes the order of its first group.
  There is no separate drawer, no floating button and no bottom bar.
- The wording of `FOUNDATION.md` section 6, rule 9 was narrower than this
  arrangement. It was amended on 12 December 2026, when this document was
  approved, and now states direct access. Section 14.2 records the change.

Section 10, task 7 tests the two-tap requirement at 390 px.

### 6.4 What is deliberately not built

- No mega-menu.
- No sticky sub-navigation that repeats the starting points on every page. The
  chosen starting point appears once, in context, as a small line with "change".
- No personalised "recommended for you" block. No cookie, no stored choice
  beyond the session.
- No second search box inside a pathway.

---

## 7. Composition: one continuous read

**Approved as the preferred direction for the next exploration.** Option A is
recorded here with its trade-off, so the decision is not reopened by accident.

One vertical reading line. The composition changes inside each part — image
bleeds left, type runs wide, a maroon interruption at Part 5 — but the reader
moves down one column of thought. A narrow margin column carries the name of
each part in sentence case.

- **For:** one reading line means the visitor never has to decode a new layout.
  It survives mobile without turning into six equal blocks. Each part can have
  its own composition without the page becoming a portfolio.
- **Against:** it is the closest of the three to a conventional institutional
  page. The distinctiveness must come from type, scale, cropping, the maroon
  turn and the pacing — not from the skeleton.

The other two options (paired spreads, chapter plates) are recorded in revision
1 and are not pursued. Paired spreads collapse into one repeated block at 390 px.
Chapter plates push the route too far down the page.

---

## 8. Photography: phasing, and what can start now

**Approved.** The review accepted the photograph rules and asked for the work
to be split. It is split in 8.3.

### 8.1 What we hold today

| Kind | What it is | Usable as evidence? |
| --- | --- | --- |
| Tower forecourt | The glass tower, globe sculpture, steps, hedge (`tower-1`…`tower-5`, `tower-square`) | Yes — real place. Caption must say RMCI complex, not campus gate. |
| Teaching | A lecturer and students at a laboratory table (`MG7709`) | Yes — real people, real room. Consent not confirmed. |
| Community | Students sitting on the floor of a room, eating and talking (`photo52024`) | Yes. Consent not confirmed. |
| Ceremony | An audience standing in the recital hall (`MoU-CIT-x-Calvin-5`) | Yes, but it shows an event, not student life. |
| Aerial land | Cleared land in BSD with roads around it (`DJI0941`) | Yes, but it is land, not a campus. |
| Alumni portraits | Four portraits published by CIT | Yes, if consent is confirmed. |
| Architectural renders | `bsd-1`…`bsd-5` | **No.** They show a building that does not exist. One is lettered "CALVIN UNIVERSITY". |
| Programme images | Nine illustrations from the admissions site | **No.** They are illustrations, not CIT teaching. |
| Generated image | `gemini_generated_image_…png.jpg` | **No.** Excluded by the earlier audit. |

Revision 1 implied that CIT has only four photographs of place and people. That
is true of the files in this repository. It is not true of CIT. The public site
now carries **more than 25 dated albums from 2023 to 2025** and a set of October
2026 photographs on the home page. The constraint is not the number of photographs.
It is that we hold four files, at web resolution, with no consent record.

### 8.2 The request to CIT Communications

Ask for files, not for a new shoot first. The shoot covers what the archive
cannot.

- The **original files** of the October 2026 photographs and the 2025 albums
  (XPC, Vocation Fair, Hari Cinta Kampus, Commencement, Open House, MoU).
- **8–12 teaching photographs**, in at least four different rooms, with the room
  named.
- **4–6 of dormitory, dining hall, chapel and the cultural centre**, interiors,
  with people.
- **3–4 of Menara Calvin and the RMCI complex**, including one that shows CIT's
  own floor and entrance, not only the tower.
- **2 of the BSD site**, clearly land under construction.
- **Written consent** for every identifiable student or staff member, with the
  date and the context of the photograph.
- **A date and a place for every file**, so captions can be true.
- **A named owner** at CIT for the archive, the consent record and the shoot.

### 8.3 What proceeds now, and what waits

| Work | Can proceed with current files | Waits for files or consent |
| --- | --- | --- |
| Type system, scale, measure, colour roles | Yes | — |
| Grid, spacing, responsive behaviour at 1440 / 834 / 390 | Yes | — |
| Content hierarchy and copy structure for all six parts | Yes | — |
| Part 2 and Part 5, which are type-only | Yes | — |
| Part 1 layout and crop logic | Yes, with the tower photograph | Final crop and caption |
| Part 3 evidence list | Yes | Which teaching photograph, and its room |
| Part 4 life section | Layout only | Its photograph, and any caption naming a person |
| Photographic continuity thread (section 9) | A test with three or four files | Final sequence, and the fourth beat |
| Programme page images | No | A real photograph per faculty, or none |
| Any photograph used to support a number | No | Consent and a photograph that shows the claim |
| Accessibility of text over photography | Measurement method now | Final measurements, on final crops |

**Gate:** no photography-dependent section is signed off until the originals,
the written consent and the date and place notes are on file. A prototype may
use the current files, clearly marked as provisional in the handover note. It
may not be presented as final.

### 8.4 The rules

Kept from revision 1, unchanged:

1. **Only real CIT photographs.** No stock, no generated image, no render
   presented as a photograph. A render is labelled or it is not used.
2. **The photograph and the sentence must mean the same thing.** A laboratory
   photograph belongs where the text is about learning, not behind a fee.
3. **Text on a photograph needs a measured scrim.** Measure the brightest area
   behind the text. If it fails, set the text on paper.
4. **Alt text says what is in the frame.** A caption may carry one fact.
5. **A person may not appear to endorse a claim they did not make.**
6. **Consent must be on file** for every identifiable person.
7. **No programme illustration as photographic evidence.**
8. **No photograph of the planned campus in the present tense.**

---

## 9. Photographic continuity: an exploration

**An exploration, not a template.** The review asks how photographs
can carry one continuous narrative rather than sit as isolated decoration. This
section sets the idea, the test and the limits. It does not fix four images.

### 9.1 The thread

The page already has a movement: arrive, believe, learn, live, choose, act. The
photographs can carry that movement if each one changes the visitor's position
in the same direction.

| Beat | Where it sits | What the frame must show | The camera's position |
| --- | --- | --- | --- |
| **Place** | Part 1 | The tower and the city around it. The visitor is outside, small, arriving. | Low, looking up, wide |
| **Learning** | Part 3 | A room where teaching happens. Hands, a table, a screen, a lecturer mid-sentence. | Inside the room, close, eye level with the work |
| **Community** | Part 4 | People together, not posing. A meal, a corridor, a rehearsal, a conversation. | Among them, at their height, wide enough for a group |
| **Participation and direction** | Part 5 or Part 6 | One person moving toward something: a desk, a door, an adviser, a stage. The frame has space in the direction of travel. | Behind and to one side, letting the subject leave the frame |

### 9.2 What makes them one thread, not four pictures

- **Scale rhythm:** wide, close, wide, open. Never two wides in a row.
- **Light:** daylight, interior warm, daylight, interior warm. The page breathes.
- **Camera height:** low, eye, eye, eye. The visitor comes down to the floor of
  the institution and stays there.
- **Direction of movement:** into the frame, across it, across it, out of it.
  The last photograph points at the page's next step without an arrow.
- **Captions:** read alone, in order, they make one paragraph of four short
  sentences. Each carries a fact, not a mood.
- **Crop logic:** one rule for all four. For example, the subject sits on the
  same third of the frame each time, so the eye finds the same anchor as it
  scrolls.

### 9.3 Where the current files break the thread

| Beat | Current file | What works | What fails |
| --- | --- | --- | --- |
| Place | `tower-1` | Real, wide, low, unmistakably a city building | It is the complex, not CIT's floor. The globe reads as a landmark, not a place of study. |
| Learning | `MG7709` | Real teaching, real people, one table | It is one room and one moment; the thread has no second teaching frame to cut against |
| Community | `photo52024` | People together, unposed, warm | The setting is ambiguous; a caption must carry the fact |
| Participation | `MoU-CIT-x-Calvin-5` | A full hall, a real event | It is an audience, not a person moving toward something. The beat is missing. |

The honest conclusion: a three-beat thread can be tested now. The fourth beat
needs a photograph we do not have. That is a specific addition to the shoot
brief, not a reason to invent an image.

### 9.4 Limits

- **Not a four-image template.** Part 2 and Part 5 carry no photograph. Part 6
  may carry two small dated ones. The home page must still work with three
  photographs if that is what arrives.
- **No repeated file.** The same photograph may not appear twice to fake a
  sequence.
- **No heavy grade to force a match.** A cool cast may be corrected. A room may
  not be turned into a different room.
- **No stock filler** for the missing beat. An honest gap beats a false frame.
- **No photograph in a section it does not describe.** The thread is a sequence
  of subjects, not a background texture.

---

## 10. Validation: what we measure, and what would change our mind

**Approved.** The review asked for completion, time, errors, confidence and
understanding of unrestricted access, across all four audience groups, and for
results to be treated as qualitative findings. This section replaces the
validation table in revision 1.

### 10.1 Who

- **20 participants, five per audience group:** future student, parent or
  guardian, current student, institutional or external visitor.
- Recruited outside CIT staff where possible. If staff only, the report says so
  and the findings are marked provisional, as the five earlier responses were.
- Each session is **provisionally** 20–25 minutes, think-aloud, one device.
  Mobile sessions run at 390 px. The pilot in 10.6 confirms or revises the
  duration before recruitment starts. Pilot participants are not one of the 20.
- No participant sees the site before the session. No participant is told the
  site's structure.

### 10.2 What we record, per task

| Measure | How | Why |
| --- | --- | --- |
| **Completion** | Yes, partial, no, against a written success condition | The primary measure |
| **Time on task** | Start of task to correct answer, seconds | Shows whether the story delays the route |
| **Errors** | Wrong page opened, wrong answer given, backtrack | Shows structural confusion, not just slowness |
| **Confidence** | 1–5 after each task | A fast wrong answer is not a success |
| **Understanding of access** | "Could you see pages outside the group you picked?" plus one follow-up | The audience-aware test |
| **Scroll depth** | Where the visitor was when the task succeeded | Tests the three-screen budget |
| Clicks | Recorded as context only | Not a measure of usability |

### 10.3 The tasks

| # | Task | Success condition |
| --- | --- | --- |
| 1 | After 10 seconds on the home page: "What is this institution, and what does it stand for?" | Names at least two of: Reformed Christian, technology and business, Jakarta. Makes no false claim. |
| 2 | "Find what one year of study costs." | Reaches the tuition destination. If the prototype shows a figure, states it correctly. If the figure is a labelled placeholder, says where the figure will be. The report records which happened. |
| 3 | "Find a programme and tell me what it covers." | Programme page in two taps, plus one accurate concentration. |
| 4 | "What is it like to live there? What about chapel and the dormitory?" | Reaches the life content in two taps and can say the dormitory is required for the first two semesters. |
| 5 | "Arrange a visit." | Visit page in two taps, and names the booking route. |
| 6 | From inside the chosen starting point, reach one page that "belongs" to another audience. | 100%, and the participant says nothing is hidden. |
| 7 | At 390 px, from the top of the home page, reach Costs, Search and the directory. | Two taps each, no scroll past Part 5. |
| 8 | Using only the directory, then only the search, find two named pages. | Both found without a starting point. |

### 10.4 How a threshold is applied

A threshold of "4 of 5" is a statement about **one audience group**, not about
the twenty participants together. The method is fixed here so a result cannot be
read two ways.

1. **Report every result per group first.** Five participants per group, five
   results per task, per group. The pooled figure is written after the five group
   figures, never instead of them.
2. **Audience-specific tasks use the per-group result.** Tasks 2, 3, 4 and 5 run
   inside a group, so that group's own result decides. A strong parent group
   cannot rescue a failing institutional group.
3. **Universal and shared-navigation tasks use the pooled result.** Tasks 1, 7
   and 8 test something every visitor needs: what CIT is, the two-tap route at
   390 px, and directory and search without a starting point. These are judged on
   all twenty, and are still reported per group. Task 6 is reported per group,
   but one failure anywhere fails it, because one visitor who believes content
   is hidden is enough (10.5).
4. **The weaker group leads the report.** When the pooled figure passes and one
   group fails, the finding is written as that group's failure. One structural
   failure in one group is a failure of the design, not a data point.
5. **The sample is qualitative.** Five people per group can show a structural
   problem. They cannot show a rate. No significance testing, no percentage of
   "users".

### 10.5 What would change the direction

| Finding | Applied to | Consequence |
| --- | --- | --- |
| Fewer than 4 of the 5 future-student participants, **or** fewer than 4 of the 5 parent participants, find the cost within 90 seconds | Per group; task 2 | The route is still buried. Fix the route before any design polish. |
| Median scroll depth past Part 5 before task 2 succeeds | Pooled over the two groups that run task 2, reported per group | The three-screen budget has failed. Move the route up, or shorten Parts 2–4. |
| Any participant, in any group, believes content is restricted by their starting point | Any single instance, all groups | The audience module fails. Rebuild it as a plain set of links. |
| Fewer than 3 of 5 in any group can describe CIT after 10 seconds, or fewer than 16 of 20 pooled | Per group first, pooled second; task 1 | Part 1 and Part 2 fail. Rewrite the opening, not the layout. |
| Fewer than 4 of the 5 participants who run the mobile session reach Costs in two taps | Per group, mobile subgroup; task 7 | The mobile header and the Menu order fail. |
| Median confidence below 4 on tasks 1 and 2 | Per group | The page is legible but not credible. |
| Three or more participants in one group, or five or more pooled, make the same error | Per group first, pooled second | A structural problem, not a copy problem. |

### 10.6 The pilot session

**Before the twenty.** Three to five participants, one from each audience group
where possible. Their results are not counted in the twenty and are not reported
as findings. The pilot answers five questions about the method, not about the
design:

| Question | What the pilot records |
| --- | --- |
| Does the session fit the time? | Start and end time per task, and the total. |
| Are the instructions neutral? | Whether any wording told the participant where to go, or named a part of the page. |
| Does think-aloud disrupt the task? | Where the participant stopped the task to talk, and whether the task was completed afterwards. |
| Do the confidence ratings say anything? | Whether the 1–5 answers differ across tasks, or are all 4 and 5. |
| Is any task redundant or over-complicated? | Any task that repeats another's route, or needs the instruction read twice. |

**What the pilot may change.** The duration, the order of the follow-up
questions, and the wording of an instruction. **What it may not change:** the
number of tasks. A task is not removed to fit the clock. If the pilot shows that
all eight need 35 minutes, the proposed duration becomes 35 minutes and 10.1 is
amended before recruitment. If a task is genuinely redundant, that is a finding
about the task, and it is recorded with its reason.

### 10.7 How the results are reported

As counts and quotes, per group, with the task, the time and the error. No
significance testing, no percentage claims about "users". The report says what
five people in each group did, and what that suggests. It does not say what all
parents think. Per group first, pooled second (10.4).

---

## 11. Consistency, page types and the Threshold

Unchanged from revision 1. Summarised here so this document stands alone.

### 11.1 One institution

At every width, on every page:

- **Identity:** the official lockup, in colour on paper and white on maroon.
  Gotham and Gotham Narrow only. Maroon, gold, grey, ink and paper only. Gold as
  a rule and an arrow, never as a fill.
- **Content:** one canonical record per topic. No page restates another page's
  fact. Aliases carry a label, never a figure.
- **Audiences:** many-to-many. Never a filter, never a lock.
- **Discovery:** `/directory` and `/search` always one step away, never dependent
  on a starting point.
- **Evidence:** every figure has a source and a date. Published-but-undated
  figures are attributed as CIT's own.
- **Accessibility:** WCAG 2.2 AA per `docs/accessibility-contract.md`. One `h1`,
  named landmarks, a skip link, 44 px targets, a visible gold focus ring, no
  hover-only content, motion 200–400 ms with reduced motion respected, no
  horizontal scroll at 320 px.
- **Interaction:** disclosures for menus, a dialog only when the surface covers
  the page, focus returned to its trigger, nothing autoplays.

Not allowed anywhere: equal card grids, uppercase micro-labels, decorative
metadata, icon rows, a second button style, a second accent colour, text on a
photograph without a measured scrim, any generated image.

### 11.2 Seven page types, seven rules

| Page type | Composition rule | Lead element |
| --- | --- | --- |
| Programme | Specimen sheet: name and concentrations, curriculum table, entry requirements, what graduates do. One real teaching photograph if it exists. One action. | The curriculum table |
| Campus-life story | Photo essay: one text measure, photographs at their own crop and size, factual captions. No link sidebar. One next step. | The photographs |
| Tuition | Numbers first. Plain table, one sentence per line, then the scholarship route, then one contact. No image above the figures. | The table |
| Institutional history | Dated chronology in one column, photographs at their dates. No invented era names. | The dates |
| Research feature | Evidence first: the grant, the group, the output. Then the work. Then the student route in. | The evidence |
| Directory | Ruled list in groups, group name visible, no icons. | The list |
| News article | Headline, date, one photograph, one measure of text, related items. | The text |

They share the header, the type system, the colour roles, the footer and the
interaction rules. That is what makes them one website.

### 11.3 What happens to the built Threshold

| Part | Action |
| --- | --- |
| The 11 pages | Kept as canonical destinations and as content evidence. |
| The tablist, the panel, "also from here" | Kept as the interaction pattern for the starting points. |
| The six reasons | Become a shared intention vocabulary, ordered by each starting point (D11 stays open). |
| `find.html` | Becomes `/directory`. |
| `css/threshold.css` and the maroon-cover / paper-letter world | Not carried forward as the site's identity. It stays as the record of one direction. |
| The 55-run accessibility result | Evidence for the pattern, not for the new design. The new design needs its own runs. |

---

## 12. Risks

| Risk | Answer |
| --- | --- |
| Audiences and intentions collapse back into one hierarchy | Section 3 is the rule. The content model keeps many-to-many. The test asks whether anything felt hidden. |
| The institution is described wrongly | Part 1 uses CIT's own wording (4.3). D16 is settled. The programme count waits for V1. |
| Menara Calvin is presented as a conventional campus | Section 4.2. The photograph is captioned as the RMCI complex. The BSD plan is always future tense. |
| A story-first page buries fees again | Header shortcuts; the task line in Part 5; the tuition page is a canonical destination; the three-screen budget; test T2 and T7. |
| Part 5 reads as a navigation module | It has a written transition, a fixed shape and a list of prohibited parts (section 5). The maroon field is the page's only colour block. |
| Five ways in duplicate each other | Section 6: five jobs, one duplication rule, two printed labels per destination. |
| Photographic continuity becomes a four-image template | Section 9.4. The page must work with three photographs, and Part 2 and Part 5 carry none. |
| Photography is too thin to carry the idea | Section 8.3. The design proceeds on type; photography-led sections wait for files and consent. |
| The BSD render implies a campus that does not exist | Labelled or dropped. Its "CALVIN UNIVERSITY" lettering is not published. |
| Published figures are treated as verified | Section 4.4. Attribute, date, or omit. Planned-campus figures are never present tense. |
| Accessibility regresses in a more expressive design | The contract is applied per page type, and each type gets its own axe and keyboard run. Text on photography is measured. |
| Validation is over-claimed | Section 10.7. Counts and quotes, not statistics. |

---

## 13. The register

### 13.1 Approved

| # | Statement |
| --- | --- |
| A1 | A visitor should be able to see who CIT is before being asked what they want, and should be able to act on what they want without learning CIT's internal structure. |
| A2 | Visitor-oriented discovery stays the governing principle. The Threshold's visual identity is released; its interaction principle is kept. |
| A3 | Audiences and intentions are two dimensions with many-to-many relations. The content model keeps them. No content is hidden. |
| A4 | One continuous reading line is the preferred composition for the next exploration. |
| A5 | Only real CIT photographs. No generated image, no stock, no render as an existing facility, no identifiable person without consent, no photograph used for a claim it cannot show. |
| A6 | Photography work is phased: type, composition, hierarchy and responsive behaviour now; photography-led sections after files and consent. |
| A7 | Validation covers all four audience groups and measures completion, time, errors, confidence and understanding of access. Results are qualitative. |

### 13.2 Design decisions: status at 12 December 2026

D10 and D12–D16 are approved. D9 is approved for the prototype only. D11 is
open. The original rationale is kept in the last column.

| # | Decision | Status and approved position | Rationale |
| --- | --- | --- | --- |
| D9 | Composition | **Approved for the prototype.** One continuous read (A4). Confirm it after validation. | It is the closest to a conventional page, so the distinctiveness must come from type, scale, cropping, the maroon turn and pacing. |
| D10 | The Part 5 question | **Approved: retain exactly "What brings you here?"** | It is the strongest line CIT has, and Part 5 now gives it a place. |
| D11 | Four starting points or six (recorded as D1 in `FOUNDATION.md` section 12) | **Open.** Both variants stay possible and are compared in the prototype. The count is not the audience count. | Both fit the model. There is no evidence yet that would close it. |
| D12 | Photography archive and consent | **Approved: start now** with CIT Communications. | It has the longest lead time, and every photography-led section waits for it. |
| D13 | The nine programme illustrations | **Approved: drop** from programme pages. Use a real photograph, or no image. | They are illustrations, not CIT teaching, and they cannot carry photographic evidence. |
| D14 | The BSD renders, including the "CALVIN UNIVERSITY" lettering | **Approved: exclude** from the initial experience. They may return only in a clearly labelled planned-campus context. Never present them as existing facilities. | They show a building that does not exist, and one carries the wrong name. |
| D15 | 88.8%, 44.4k sqm, hall and dormitory capacities | **Approved:** no undated figure as established evidence. Attribute and date with adequate context, or omit. Planned-campus figures are always in the future tense. | CIT publishes the figures, but not their date, method or source. |
| D16 | The public description of CIT | **Approved:** "A Reformed Christian institution of higher education in Kemayoran, Jakarta." Do not use "university" unless CIT explicitly confirms that positioning. | It is CIT's own wording, and no CIT page in English calls itself a university. |

### 13.3 Content requiring source verification

| # | Item | Where it blocks |
| --- | --- | --- |
| V1 | Programme count: 9 or 10. CBIO is on the admissions site and in the menu, but not on the Undergraduate Program page. | Part 1 copy, the Study page, the directory |
| V2 | Where the dormitory is, relative to Menara Calvin | Part 1, Part 4, the visit page |
| V3 | Tuition figures per programme and per year | Tuition page, test T2 |
| V4 | Scholarship terms, amounts and deadlines | Tuition page, parent pathway |
| V5 | Admission documents and the 2027 intake dates | Apply page |
| V6 | Academic calendar dates | Current-student pathway |
| V7 | Library access rules for the public | Current-student pathway, directory |
| V8 | KEPLER and Moodle URLs and their access rules | Student systems |
| V9 | Leadership, governance, history, statement of faith in English | Institutional pathway, page type "history" |
| V10 | Student care and safety, including PPKS | Parent pathway |
| V11 | Office names and meanings: PPKPT unknown; LPMI and LPPM inferred | Directory, contact page |
| V12 | The source and cohort years behind 88.8% | Part 3, research and outcomes copy |

### 13.4 Photography and consent dependencies

| # | Dependency | Blocks |
| --- | --- | --- |
| P1 | Original files of the October 2026 photographs and 2025 albums | Part 1, Part 4, news |
| P2 | 8–12 teaching photographs, four or more rooms, rooms named | Part 3, every programme page |
| P3 | 4–6 life interiors: dormitory, dining hall, chapel, cultural centre | Part 4 |
| P4 | One "participation and direction" photograph | The fourth beat of the thread |
| P5 | Written consent for every identifiable person | Any photograph with a face |
| P6 | Date and place for every file | Every caption |
| P7 | A named owner at CIT for the archive, consent and the shoot | The whole schedule |

### 13.5 Decisions from FOUNDATION.md that stay open

D2–D8 are unchanged and are not reopened here. They are listed in
`docs/FOUNDATION.md`, section 12.

### 13.6 Still open after approval

| # | Item | Type | Blocks | Who answers |
| --- | --- | --- | --- | --- |
| D11 | Four or six starting points | Decision | Part 5's final composition. Until it closes, the prototype runs both variants. | You, after the prototype |
| V1 | Nine or ten programmes | Verify | Part 1, the Study page, the directory | CIT Communications |
| V2 | Where the dormitory sits | Verify | Part 1, Part 4, the visit page | CIT Communications |
| V3–V12 | Content and source details | Verify | Named pages and pathways. Tracked in `docs/VERIFICATION-TRACKER.md`. | CIT Communications and the named office |
| D2–D8 | Unchanged entry-model decisions | Decision | Entry details outside this document's scope | You |
| P1–P7 | Photography and consent | Dependency | Every photography-led section | CIT Communications |
| Validation | Pilot, then the eight tasks with 20 participants | Evidence | Any claim that the direction works | The design team |

**Closed at approval:** D10 and D12–D16. **Closed by this document:** R1, the
wording amendment in `FOUNDATION.md` 6, rule 9. It was applied on 12 December
2026, with the earlier note kept as history.

### 13.7 The three approval levels

Approval of the experience direction is not approval of a prototype, and it is
not approval of implementation. The three levels are separate on purpose.

| Level | What it approves | What it does not approve | State at 12 December 2026 |
| --- | --- | --- | --- |
| **Experience direction** | The argument, the content architecture, the navigation principles, the photography rules, the validation approach, and D10 and D12–D16. | A design, a prototype, any page in production. | **Approved.** |
| **Prototype** | One home page, in both D11 variants, as a test artefact. | The inner pages, the complete content architecture, any production change. | **Not approved.** The brief is prepared in `docs/PROTOTYPE-BRIEF.md`. |
| **Implementation** | The build of the public website, route by route. | Nothing above it. It is the last gate. | **Not authorized.** No page is built or deployed. |

The prototype carries a label in its handover note: *direction approved,
prototype only, not for production*. Passing a test does not move the work to
the next level. Each level needs its own approval.

---

## 14. Consistency check

The five corrections were checked against `docs/FOUNDATION.md`, against
`data/content-model.ts` and against the rest of this document.

### 14.1 What the corrections do not touch

| Item | Where it lives | Effect of A–E |
| --- | --- | --- |
| Audience model: four groups | `FOUNDATION.md` 3.1; this document 3.1 | None. A and D refer to these four groups. They do not change them. |
| Audiences and intentions as many-to-many | `FOUNDATION.md` 3.3 and 5.3; this document 3 | None. The count in D11 is a composition parameter, not a relation. |
| Canonical rule: one topic, one destination | `FOUNDATION.md` 2.1 | B states where a title may be printed. It does not change the rule, an alias or a URL. |
| 16 records and their `audiences` arrays | `data/content-model.ts` | None. No record, path, pathway or intent is edited. B's example uses `costs`, which already exists with two aliases. |
| Directory and search independent of pathways | `FOUNDATION.md` 6, rule 3 | None. B and C confirm it. |
| Unrestricted access | `FOUNDATION.md` 3.3; this document 3.4 | None. C keeps it at 390 px. That is why the Menu order matters. |
| Institutional description and its caveats | This document 4, D16, V1, V2 | None. No fact, figure, programme or place is added or changed. |
| Six-part narrative and the Part 5 turn | This document 5 | A changes one list item from "four" to "the starting points". The turn, its shape and its prohibitions are unchanged. |
| Five surfaces and their jobs | This document 6 | None. B and C explain the rule and the narrow layout. The five jobs and their names are unchanged. |
| Photography rules and phasing | This document 8 and 9; A5, A6 | None. |
| Accessibility contract | `docs/accessibility-contract.md`; this document 11.1 | None. C adds no control and removes none. The Menu is an existing disclosure and keeps its 44 px targets and its focus order. |
| Seven page types | This document 11.2 | None. |
| Risks and registers | This document 12 and 13 | Nothing is removed. D11's wording is clearer. |
| D2–D8 | `FOUNDATION.md` 12 | Untouched and not reopened. |

### 14.2 The two places where wording had to be reconciled

| Place | What it said | What revision 3 says | Why this is a correction, not a reversal |
| --- | --- | --- | --- |
| `FOUNDATION.md` 6, rule 9: "Apply, Costs, Visit and Contact stay visible at every width." | Visible at every width. | Directly accessible at every width. At 390 px, Apply and Search are permanently visible, and Costs, Visit and Contact are one tap into the Menu (6.3). | The principle is reachability. Four actions plus the logo and Search cannot hold the target size and the logo clear space at 390 px. **Amended in `FOUNDATION.md` on 12 December 2026, when this document was approved. The earlier note stays as history.** |
| `FOUNDATION.md` 12, D1: "Four doors or six task reasons" | Recorded with a recommendation of four. | The same question, recorded as D11, **open**. | Revision 2 already recorded it as open and named it D11. Revision 3 removes the leftover "four" that read as a decision. The recommendation in `FOUNDATION.md` is a recommendation, not an approval. |

### 14.3 The parts left alone on purpose

`FOUNDATION.md` 4.1 recommends four doors and explains why. That section is
already marked superseded in part and points here. Revision 3 does not rewrite
it, and does not adopt its recommendation as a decision.

If D11 closes as six, the places that change are: `FOUNDATION.md` 4.1 and 12
(D1), this document 3.3, 5, 6 and 13.2, and the composition of Part 5. Nothing
else does. No record, URL, page type, photograph rule or accessibility rule
changes with it.

### 14.4 Checks run

- `npx tsc data/content-model.ts --noEmit --strict` still passes. No data file
  was edited.
- Every section heading and rule that this document cites exists and matches.
- The one wording conflict found, `FOUNDATION.md` 6 rule 9, is resolved. The
  rule was amended on 12 December 2026, and the earlier note stays beneath it as
  history. No decision, record or URL was changed to resolve it.
- No figure, programme, tuition amount, scholarship term or photograph was added.

---

## 15. Not in this approval

- No page is designed or built. There is no prototype for this direction yet.
- No production page, route or component is changed.
- No CMS, database or personalisation service is added.
- No tuition, scholarship, calendar, leadership or policy fact is invented.
- No claim of validation. Section 10 is a plan, not a result.
- The other five exploration directions are untouched.
- No photograph is commissioned, purchased or downloaded in this step.

---

## 16. Next steps after approval

This document is approved. It is no longer a proposal for review.

The operational work now runs in this order:

1. **Requests ready, not sent.** The photography and archive request and the
   V1/V2 verification request are drafted in `docs/cit-requests/`. D12 authorizes
   the archive work to start. Section 3 of the approval also says that nothing is
   sent without explicit authorization, so the drafts wait for that word.
2. **Verification tracker.** V3–V12 are organised in
   `docs/VERIFICATION-TRACKER.md`, with the blocking page and the owner for each.
   No item is filled with a placeholder fact.
3. **Prototype, both variants.** The controlled brief is
   `docs/PROTOTYPE-BRIEF.md`. One home page, six parts, 1440, 834 and 390, with
   four and with six starting points and nothing else different. D11 stays open.
4. **Validation.** The pilot in 10.6 comes first. Then the eight tasks with 20
   participants. Neither has run. Nothing in this document is validated.

The photography-dependent sections are signed off in a later pass, after P1–P7.
No inner page is designed before the home page sequence holds.
