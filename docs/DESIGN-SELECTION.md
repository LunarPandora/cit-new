# CIT — design selection among six website directions

Date: 12 December 2026. Scope: the six current directions only
(`docs/exploration/site/01.html`–`06.html`). No prototype was changed.

Evidence: five responses in
`Kuesioner Pengujian Usability Website CIT (Responses).xlsx`
(11 December 2026). This is a small qualitative sample of CIT email accounts,
not applicants, parents or external visitors. It shows where people hesitated;
it does not measure success rates. The recommendations below stay provisional.

---

## 1. What the five responses say

| Task | Evidence | Reading |
| --- | --- | --- |
| Find undergraduate programmes | 4 of 5 looked for Academics (one after scrolling the home page); 1 looked for the major and the lecturers. 4 found the answer; 1 did not at once; 2 chose a wrong menu first. | The label "Academics" works. The path after it is uneven. |
| Find tuition and scholarships | 3 of 5 did not know where to look; 2 found it. One called scholarships "hidden in the Admissions tab"; one asked for a separate tab; one asked for a cost column. | The weakest task. The information exists but has no visible entry. |
| Schedule a campus visit | 2 said easy; 3 said not easy or expected it elsewhere. | Visit is buried under Admissions. |
| Understand Student Life, Dormitory Life, Spiritual Life | 3 said yes, but 2 of those asked where Spiritual Life sits or whether it is under Chapel. 2 said no. Two asked for one Student Life page with a short explanation before the sub-pages. | The labels are not self-explanatory, and there is no overview. |
| Offices, library, contact | Contact was found in the footer or by searching sub-pages. Wanted a direct Contact/Apply control near the top. | Contact is a footer habit, not a designed route. |
| Mobile and overload | Full-screen menus felt overwhelming; one could not set priorities; asked for section→sub-section expansion. One menu link opened a heavy page. | Reduce simultaneous choice and weight. |
| Readability and visual consistency | Headline over the building was hard to read; overlay text failed; buttons used red and blue; colours felt busy; AI imagery was disliked strongly. | One clear type and colour system, real photography. |

Individual suggestions are evidence, not requirements. The repeated signals are:
familiar labels matter, fees need a visible entry, visit is hard to find, Life
needs an overview, contact should be visible, and mobile menus should not open
48 equal choices at once.

---

## 2. Scoring

Each journey is scored 1–5 for **discoverability and clarity of the path**, not
for whether a destination exists somewhere:

- 5 = one clear step from the landing page, label matches the task.
- 4 = one or two steps, no ambiguity.
- 3 = reachable, but needs a correct guess or an extra layer.
- 2 = only through an indirect route or a misleading label.
- 1 = no reasonable path.

## 3. Five-journey matrix

| Journey | 01 Threshold | 02 Term | 03 Grounds | 04 Catalogue | 05 Question | 06 Web |
| --- | --- | --- | --- | --- | --- | --- |
| 1. Programmes and how to apply | 4 | 3 | 3 | 5 | 3 | 2 |
| 2. Parent: tuition and scholarships | 3 | 3 | 2 | 4 | 3 | 2 |
| 3. Campus visit | 4 | 2 | 3 | 4 | 4 | 2 |
| 4. Student life | 2 | 2 | 3 | 3 | 2 | 2 |
| 5. Offices, library, contact | 2 | 2 | 1 | 4 | 3 | 1 |
| **Total / 25** | **15** | **12** | **12** | **20** | **15** | **9** |

The matrix measures structure, not live usability. All links are placeholders.

---

## 4. Individual assessments

### 01 The Threshold — intent first

**Strongest decision.** It asks "What brings you here?" and answers with a page
written for that reason. Six large doors replace 48 equal links. This is the
clearest answer to the "journey is not sharp" and "menu is overwhelming"
findings.

**Biggest usability weakness.** It removes the vocabulary the testers used. Four
of five opened "Academics"; there is no Academics reason. Student Life has no
reason at all, so journey 4 fails at the first decision. Tuition sits inside
"To apply" and assumes the visitor chooses that reason. Offices and contact are
two steps away through the index.

**Biggest content weakness.** The letter format gives equal weight to strong and
thin content. Study, Apply and Visit are substantial; Work and the institutional
pages are thin. A visitor cannot compare programmes or see costs from the
programme list.

**Before implementation.**
- Add a "Life at Calvin" reason, or a visible Life path.
- Give tuition and scholarships their own visible entry on the home page and in
  the reason panel.
- Keep the familiar labels inside each reason panel.
- Add search, or put the index in the masthead.
- Test the six reasons with applicants before committing.

**Preserve the premise?** Yes, as the strongest alternative. Intent-first is the
best answer to overload, but it should not be the only navigation.

### 02 The Term — time

**Strongest decision.** The dated record is honest and specific: news filtered
by 2025, 2026, 2027, with a photographic contact strip. The paper-and-rules
identity is coherent and uses CIT's own dates.

**Biggest usability weakness.** Time is the organising axis of news, not of
study, fees or visits. The 2025/2026/2027 buttons sit in the masthead where the
testers looked for sections, so the main control answers a question most
visitors do not have. Two year controls exist (mast and agenda). Reaching a
section takes the agenda, then a section, then an item.

**Biggest content weakness.** There is no programme table, no cost information,
and no Life overview on the page. The strongest content is the record, which is
not what prospective students need first.

**Before implementation.**
- Limit the year filter to News & Events.
- Add a conventional section menu and remove the duplicate year control.
- Add a Life overview.
- Build programme and fee content.

**Preserve the premise?** The visual world, for the record and news. Not the
navigation premise.

### 03 The Grounds — place

**Strongest decision.** The campus is the evidence. The BSD plan, the rooms that
carry a curriculum, and the address are the best campus content of the six. The
architectural-survey language is distinctive and not generic.

**Biggest usability weakness.** A plan is a poor index for tasks. The six zones
are sections in disguise, but the spatial arrangement adds a decoding step, and
the SVG targets hide 32 destinations behind a panel. Audience groups are only a
utility line of labels. Offices and the library have no route; contact is in the
footer and the visit block.

**Biggest content weakness.** Excellent on place, weak on study and institutional
information. It answers journey 3 and part of 4, and little else.

**Before implementation.**
- Keep the plan as the Visit / Campus page, not as global navigation.
- Add a conventional section list for everything else.
- Expose offices, library and contact.
- Enlarge the plan targets and test them on touch.

**Preserve the premise?** As a chapter or a Visit page, yes. As site navigation,
no.

### 04 The Catalogue — document

**Strongest decision.** The contents page is a real map: six chapters, all
items, four audience groups, page numbers and chapter summaries. It uses the
labels testers looked for, shows the whole institution at once, and gives each
item a hierarchy through type and grouping. The reading measure, chapter
structure and marginal notes make the content the design, not decoration.

**Biggest usability weakness.** 48 links in one overlay is still a lot, and the
items are set at 13–13.5 px. On mobile the contents becomes a long single column.
The book metaphor is quiet to the point of dryness for a first-time visitor, and
the page numbers are decorative: nothing paginates. Contact is in the footer,
not in the masthead.

**Biggest content weakness.** The chapters are broad. Life at Calvin is one
chapter, so the Student / Dormitory / Spiritual distinction that confused testers
is not explained up front. Tuition sits inside Admissions, exactly where the
current site hides it.

**Before implementation.**
- Add a "Start here" tier above the contents: programmes, apply, tuition, visit.
- Give Life an opening explanation before its three sub-pages.
- Give tuition and scholarships a front-matter entry and a chapter section.
- Put Contact in the masthead.
- Raise contents type to 16 px and rows to 44 px.
- On mobile, open one chapter at a time; do not show 48 rows.
- Remove the page numbers or make them real.

**Preserve the premise?** Yes. It is the most complete and the most scalable.

### 05 The Question — query

**Strongest decision.** Search and the full index are on the same page, and the
"Questions people ask" row uses the visitors' words: what can I study, what does
it cost, where will I live, can I see the campus. For known-item tasks this is
the fastest of the six.

**Biggest usability weakness.** It needs the right word. "Fees" does not match
"Tuition & Scholarships"; "dorm" works, "life" returns three unrelated entries.
Results are a flat alphabetical list; "life" reproduces the exact confusion the
testers reported. The page gives no hierarchy of importance, and the input is the
primary control, so a visitor who does not know the vocabulary is stuck.

**Biggest content weakness.** It is an index, not an explanation. No programme
structure, no fee explanation, no Life overview.

**Before implementation.**
- Synonym and Indonesian-language matching (biaya, asrama, beasiswa).
- Grouped results with short explanations.
- A Life overview.
- A visible Apply / Visit / Contact row.

**Preserve the premise?** Search as a utility, yes. Search as the primary
navigation, no.

### 06 The Web — relation

**Strongest decision.** The relation idea names a real CIT distinction:
programmes lead to research, research to industry, industry back to teaching.
The night map is memorable and unmistakably not a template.

**Biggest usability weakness.** The graph encodes editorial relations, not
visitor tasks. Six anchors only; every destination sits in a side panel; the
hero graph is decorative while the real map repeats it. On mobile the graph and
its labels compete. Offices and contact are absent from the navigation. Fixing
the task failure means removing the graph from navigation, which removes the
premise.

**Biggest content weakness.** The relation prose is narrow. No programme table,
no fees, no Life overview.

**Before implementation.** Keep the graph as an "ecosystem" explainer on About
or Research, and build a conventional menu. That is a different direction.

**Preserve the premise?** As an editorial module, yes. As navigation, no.

---

## 5. Recommendation

**Strongest overall: 04 The Catalogue.**

Why:
- The testers behaved like readers of a contents page: they looked for
  "Academics", "Admissions", then an item. The Catalogue uses exactly that
  shape, with every label visible.
- It is the only direction that can show programmes, steps, values, research and
  news in one coherent document, with a reading measure and a clear hierarchy.
- It supports all five journeys at 3 or better, and four at 4 or better. No
  other direction does.
- It scales: new destinations join a chapter; they do not break the metaphor.
- Its mobile form is naturally linear and can become an accordion, which matches
  the mobile feedback.
- It uses CIT's brand assets plainly: Gotham, maroon, paper, the official lockup,
  no new colours, no invented logo. It does not read as an AI template.

Its weaknesses are fixable without changing the premise. The missing prominence
for fees and contact, and the Life explanation, are content and hierarchy
problems, not a reason to reject the direction.

**Strongest alternative: 01 The Threshold.**

It is the best answer to overload and to the weak student journey. It should be
kept as the second option, especially if CIT wants to lead with intent rather
than institutional structure. It is not the first choice because it drops the
labels testers used and has no path for Student Life.

**Should not proceed: 06 The Web.**

The relation graph is the design. It cannot be fixed for wayfinding without
removing the graph from navigation, and the remaining page is a conventional
layout with a decorative diagram. It scores lowest on four of five journeys and
has no route to offices, the library or contact. Keep it as a visual reference
for an "ecosystem" module, not as a website direction.

**Second to drop: 02 The Term.** A year ruler is a filter for news, not a
wayfinding system. Its record is worth keeping as a News pattern.

**On a hybrid.** Do not merge the six. One limited borrowing is defensible:
a "Start here" block on the Catalogue home page, with four intents (study, apply,
fees, visit), because both are printed-document ideas and it answers the
"journey is not sharp" finding. It must be tested as a front-matter device, not
imported as a reason overlay. If the test fails, the Catalogue stands alone.

---

## 6. Required refinements before implementation

1. Contents hierarchy: Start here (4 entries), then six chapters, then four
   audience groups. Keep all 48 labels.
2. Life at Calvin: a short overview that defines Student Life, Dormitory Life
   and Spiritual Life before their pages.
3. Tuition & Scholarships: a visible front-matter entry, a chapter section, and
   a contact route. Do not leave it only inside a list.
4. Contact in the masthead, at every width, plus the footer.
5. Contents typography at 16 px, 44 px rows, contrast measured on paper.
6. Mobile contents as chapters that open one at a time.
7. Remove the decorative page numbers or connect them to real sections.
8. Content check on every claim; no AI imagery; one button system.

## 7. Outstanding validation

- Five more responses, ideally external applicants and parents, with tasks and
  time, not opinions only.
- Test the Catalogue prototype on the five journeys, desktop and mobile:
  success, wrong turns, time, and where people look first.
- Test the words visitors use for money: tuition, fees, cost, biaya, beasiswa,
  scholarship.
- Test the "Start here" block separately; keep it only if it improves the first
  click.
- Readability at 320 px, 200% text zoom, and on a real phone.
- Accessibility audit: screen reader, keyboard, focus, targets, contrast.
- Performance on a mobile network; set a page-weight budget.
- Content sign-off for programmes, fees, offices and contacts.
- Growth test: 60–80 destinations, and whether the contents still reads.

## 8. Status

No prototype was changed during this evaluation. After it, the client chose to
develop The Threshold further, so `docs/THRESHOLD.md` now records a full
Threshold site (11 pages) developed around the intent-first navigation. That
development is exploration work: it is not a selection of the final concept, and
the other five directions are unchanged. This report stays provisional.
