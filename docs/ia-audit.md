# CIT navigation — information architecture audit

Scope: the provisional content in `data/navigation.ts` and the six visual
directions in `docs/mac/`. No label is removed, renamed or invented.

**Status (11 December 2026): approved and implemented.** P1 to P7 are in the six
concepts. P3 (visitor-first order) and P5 (Research third in About) are applied
in `data/navigation.ts`. P6 (current section) is a `currentSection` prop on every
concept; the lab has no inner pages, so it is not visible there. The proposals
below are kept as the record of the decision.

---

## 1. What exists

| Layer | Groups | Destinations | Notes |
| --- | --- | --- | --- |
| Primary | 6 | 32 | About 8, Academics 4, Life at Calvin 6, Admissions 6, News & Events 4, More to Explore 4 |
| Audience | 4 | 16 | Parents 5, Alumni 3, Offices 4, Helpful Links 4 |
| Actions | — | 3 | Apply Now, Visit Calvin, Request Info |
| Search | — | 1 | Search CIT |

Duplicates by design: **Tuition & Scholarships** (Admissions, Parents),
**Schedule a Visit** (Admissions, Parents), **Academic Calendar** (Academics,
Helpful Links). They serve two intents. Keep both. Give each a unique accessible
name with its group, for example "Admissions · Tuition & Scholarships" and
"Parents · Tuition & Scholarships".

### Layer model

| Kind | Content | Rule |
| --- | --- | --- |
| Primary | The six sections | Always one decision away. Never mixed with audience roles. |
| Secondary | The 32 section items | Shown when their section is open. |
| Audience | Parents, Alumni, Offices, Helpful Links and their 16 items | A separate layer with its own entry. |
| Actions | Apply Now, Visit Calvin, Request Info, Search | Always visible, at every width. |
| Utility | Offices (Rectorate, LPMI, LPPM, PPKPT) | Secondary, never primary. It is an internal structure. |

The Offices group is the clearest case of internal structure. A first-time
visitor does not look for "LPMI". Keep it under the audience layer, where it
serves staff and partners, and never promote it into the six sections.

---

## 2. Reachability in the six directions

Measured from the compositions, menu closed, desktop.

| | A | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| Six primary labels visible at rest | yes | yes | no | yes | yes | no |
| Section items in the menu | yes | yes | yes | yes | yes | yes |
| Four audience labels | ribbon | column | foot | foot | rail | no |
| Audience items in the menu | no | yes | no | no | yes | no |
| Apply at rest | yes | yes | page | yes | yes | dock |
| Visit at rest | page | page | page | yes | page | dock |
| Search at rest | ribbon | yes | menu | yes | yes | dock |
| Contact in the menu | no | yes | no | no | yes | no |

**Finding IA-1.** Only B and E expose the 16 audience destinations. A, C and D
show the four labels as plain links, so a parent who wants tuition must leave
the menu and find it on a page. F does not show the audience layer at all. This
breaks journeys 3, 6 and 7 in four of six directions.

**Finding IA-2.** Contact Us is inside Helpful Links, and Helpful Links is only
reachable in B and E. Journey 7 fails in four directions.

**Finding IA-3.** About leads every menu. The top tasks are study programs and
admissions (journeys 1 and 2). A first-time visitor reads "About" first, which
is the institution's order, not the visitor's.

**Finding IA-4.** C hides all section labels at rest and F hides them until Menu
opens. This is each architecture's trade-off. It is acceptable only because
Search, Apply and Visit stay visible; recognition still costs one extra step.

**Finding IA-5.** Offices shows four acronyms with no context. The group label
is the only explanation. Keep the label next to the items at all times.

**Finding IA-6.** Calvin Research Center is a differentiator (five groups,
Rp24.75bn in grants) but sits sixth in About, after Statement of Faith and RLAC.
The word "Research" appears in no primary label.

**Finding IA-7.** "More to Explore" is opaque. Its summary exists ("Programs
that start somewhere else") but B, E and F do not show it.

**Finding IA-8.** No direction shows the current section on an inner page. The
open menu shows it, but after the menu closes the visitor has no wayfinding cue.

**Finding IA-9.** Search is an icon without a visible label in B, D and E. The
accessible name exists; the visual label does not.

---

## 3. Seven journeys

Steps: 1 = one activation from the landing page; 2 = open a menu and choose;
3 = open a menu, choose a group, then choose the item. Confidence: high = the
label matches the task and the item is one decision away; medium = one extra
step or an indirect label; low = not visible in the menu, or a page detour.

| Journey | A | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| 1. Discover study programs | 2 · high | 2 · high | 3 · medium | 2 · high | 2 · high | 3 · medium |
| 2. Understand admission requirements | 2 · high | 2 · high | 3 · medium | 2 · high | 2 · high | 3 · medium |
| 3. Parent: tuition and scholarships | 1 · medium | 2 · high | 2 · low | 2 · low | 2 · high | 1 · low |
| 4. Schedule a campus visit | 1 · high | 1 · high | 1 · high | 1 · high | 1 · high | 1 · high |
| 5. Student: campus life | 2 · high | 2 · high | 3 · medium | 2 · high | 2 · high | 3 · medium |
| 6. Alumnus: alumni activities | 1 · low | 2 · high | 2 · low | 2 · low | 2 · high | 1 · low |
| 7. Office or contact detail | 2 · low | 3 · high | 2 · low | 2 · low | 2 · high | 1 · low |

Journeys 1, 2, 4 and 5 are strong everywhere. Journeys 3, 6 and 7 fail wherever
the audience layer is only a label. Journey 4 is strong because Visit is a
persistent action, not a menu item. That is the model the audience layer needs.

---

## 4. Proposals

All proposals keep every label. Each is marked by what it changes.

**PROPOSAL P1 — Expose audience items in every direction.**
A: make the four ribbon labels disclosures, or add one "Information for" panel
that holds all four groups. C: the band foot becomes four disclosures. D: the
panel foot becomes an expandable utility block. F: add the four groups to the
curtain, below the section links. Adds no label; exposes 16 existing items.
Fixes IA-1, journeys 3, 6, 7.

**PROPOSAL P2 — Keep the three actions and Search visible at every width.**
Apply and Visit in the header or dock; Search with a visible label at desktop
and an accessible name on mobile; Contact Us in the menu's utility section.
Adds no destination; changes prominence. Fixes IA-2, IA-9.

**PROPOSAL P3 — Visitor-first order in the menu.**
Academics, Admissions, Life at Calvin, About, News & Events, More to Explore.
Rationale: journeys 1, 2 and 5 come before institutional self-description. This
changes order only. It needs approval because the current order was approved
with the architectures.

**PROPOSAL P4 — Show the group summary whenever a group opens.**
The copy already exists in `data/navigation.ts`. B, E and F show none today.
Improves recognition, especially for "More to Explore" and "Offices".

**PROPOSAL P5 — Move Calvin Research Center up inside About.**
Place it fourth, after Statement of Faith. Order only. Makes the research
distinction findable without adding a label.

**PROPOSAL P6 — Show the current section on inner pages.**
A quiet label in the header, taken from the page's section, not a new
destination. Fixes IA-8. Needs a visual decision, so it is not in the current
compositions.

**PROPOSAL P7 — Keep group context in every duplicate.**
Visible group heading plus a unique accessible name. No visual change where the
group heading is already visible (B, E); add it where it is not (A, C, D).

---

## 5. What this audit does not decide

- It does not rename or merge any group. "More to Explore" and "Offices" stay.
- It does not add a Research section to the primary navigation.
- It does not change the approved architectures.
- P3, P5 and P6 need explicit approval because they change order or add a
  persistent element.
