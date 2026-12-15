# CIT navigation — design critique and second pass

Six navigation architectures, one CIT identity. This document reviews the
compositions against the principles in the brief, records what failed, and
describes the redesign. Nothing is implemented.

Board: `docs/mac-direction-v2.jpg`. Sources: `docs/mac-comps.html`,
`docs/mac-comps-mobile.html`, `docs/mac-comps.css`. Captures: `docs/mac/`.

---

## 1. Concept critiques

### A — Classic Institutional, the Quiet Portico

**Philosophy.** Apple HIG clarity and deference, with NN/g recognition rather
than recall. The institution speaks first; the page content leads.

**UX problem.** A large institution needs a low-risk entry that works for
visitors who scan by section. Two tiers separate two different jobs: the four
audience groups and search sit in the maroon ribbon; the six academic sections
and Apply sit in the masthead. A visitor does not have to decide which kind of
destination they want before they start.

**Hierarchy.** Maroon ribbon, then masthead, then the 60 px headline, then the
photograph, then the facts and programme list. In the open state the section
name in the left gutter is the anchor, the links are the body, and the
photograph is the quiet edge.

**Space, geometry, type.** An 860 px measure with wide margins. The shelf is
236 px tall, attached to the masthead, with a 30 px bottom radius and no frame.
A 38 px Gotham Narrow section name, three open link columns, one photograph
bleeding into the shelf's bottom-right corner. No dividers, no chips.

**Interaction.** A section trigger opens the shelf. The page dims and blurs but
does not move, so the visitor keeps their place. Escape closes. The trigger
keeps focus. The header stays crisp above the dim.

**Why it is different.** It is the only concept with a two-tier header, the only
one that dims the page, and the only menu attached to the masthead as a shelf.

---

### B — Modern Mega Menu, the Expansive Shelf

**Philosophy.** Material 3 adaptive layout and Fluent depth, with NN/g
visibility of system status.

**UX problem.** Visitors who do not know CIT's vocabulary need to see the whole
map at once. One board removes recall and the need to open six menus. The
trigger changes from Explore to Close, so the state is always visible.

**Hierarchy.** Pill header, oversized narrow headline, photograph with one fact
chip, then the board: audience column, three section columns, one tall
photograph. The board is the second page, not an overlay.

**Space, geometry, type.** A 64 px pill header inset 14 px. A 56 px headline.
The board is a 38 px shell with three unequal zones and no dividers; the
audience column is type on paper, not a tone block. Section names are 24 px
Gotham Narrow; links are 13 px.

**Interaction.** Explore pushes the page down. The board is in normal flow, so
nothing is hidden behind it. Escape closes. The trigger label and `aria-expanded`
both change.

**Why it is different.** It is the only concept that moves the page and the only
one that shows every destination at once.

---

### C — Editorial Minimalist, the Reading Room

**Philosophy.** Editorial composition and Apple deference, with NN/g aesthetic
minimalism and Gestalt continuity.

**UX problem.** A reader wants one section without a wall of links. At rest
there are no section labels at all; the page is an article. Index opens a plane
that shows six names and only the active section's links.

**Hierarchy.** Centred wordmark, 54 px headline, lede, facts, then a photograph
that breaks the measure. The index plane is secondary: it meets the masthead
and bleeds off the right edge, so it reads as a sheet of paper, not a card.

**Space, geometry, type.** A 760 px measure, 28 px Gotham Narrow names in three
columns, links in two columns, utility on one quiet line. No rules. One soft
corner at the bottom left; the right edge is off-screen.

**Interaction.** Index slides the plane in from the right. Moving across the six
names changes the links in place. The page stays visible on the left. Escape
closes.

**Why it is different.** It is the only concept with no section labels at rest
and the only type-only menu.

---

### D — Immersive Student-Centric, the Field

**Philosophy.** Fluent layering and material depth, with NN/g recognition: an
image plus a label is faster to recognise than a label alone.

**UX problem.** Prospective students choose by feel and place, not by
department name. The photograph carries the decision, and the rail keeps six
destinations visible without a top bar. Life at Calvin and Admissions lead,
because those are the two questions a prospective student asks first.

**Hierarchy.** Photograph, headline, actions, facts, then the rail. The rail is
the only navigation, so it must be visible but quiet.

**Space, geometry, type.** A full-bleed photograph inset 14 px with a 38 px
radius. A 96 px rail of 44 px image tiles with 9.5 px labels. A 58 px headline
on a soft gradient base. No bar, no panel at rest.

**Interaction.** The rail opens a 424 px photo panel. The active row shows its
links on the panel material, not in a nested white box. Escape closes. On
mobile the rail becomes a horizontal strip above the bottom edge.

**Why it is different.** It is the only concept where navigation sits on the
image at the right edge, and the only one ordered by student need rather than
by institutional structure.

---

### E — Split-Level Navigation, the Two Layers

**Philosophy.** Gestalt similarity and Material 3 shape. Maroon means "audience"
everywhere: the rail, the menu strip, the active state.

**UX problem.** Two mental models compete: academic sections and audience roles.
If they share one surface, visitors must choose a mode before they can choose a
destination. Two edges, two menus, no shared surface.

**Hierarchy.** Institution bar, audience rail, then the drawer: a maroon section
strip, a paper link sheet, one bleeding photograph. The strip is the bridge
between the two layers.

**Space, geometry, type.** A 68 px bar, a 58 px detached maroon rail, a drawer
with a 62 px maroon strip and a 214 px paper sheet. 22 px Gotham Narrow names on
the strip, 13.5 px links, one 286 px image.

**Interaction.** The bar opens the drawer. The rail opens its own flyout from the
right edge. The two never open on the same surface. Escape closes the active
layer and returns focus to its trigger.

**Why it is different.** It is the only concept with two navigation layers on two
edges, and the only menu that carries the audience colour into its own strip.

---

### F — Experimental Contemporary, the Curtain

**Philosophy.** Fluent depth and Material 3 meaningful motion, with NN/g user
control.

**UX problem.** A first-time visitor needs one obvious control and a memorable
entry. There is no top bar to hunt for. The dock is always in the same place,
and it stays as the close control, so the visitor never loses the way out.

**Hierarchy.** Photograph, wordmark, 84 px headline, dock, then the curtain:
a stepped ladder of six sections, the active links, one tall image.

**Space, geometry, type.** A full-bleed photograph. A 64 px translucent dock. A
604 px curtain with a 38 px top radius. The ladder steps 26 px per section, so
the list reads as a descent, not a grid.

**Interaction.** The curtain rises from below with one easing curve. The dock
label changes from Menu to Close. Escape closes. Reduced motion removes the
travel and keeps the state change.

**Why it is different.** It is the only concept with no top bar, the only bottom
control, and the only menu that uses position, not columns, to show hierarchy.

---

## 2. Side-by-side critique

### 2.1 Repetition audit

The first pass had a real repetition problem. A, B and E all used a top bar plus
a large rounded panel. A and E were the closest pair: both were paper panels
with a left text column, a link grid and a photograph at the right. At a glance
they read as the same menu with different labels.

C also used a rounded card, which is the wrong answer for an editorial concept.
B had a tone block inside its board and a caption box on its photograph, so the
mega menu contained two boxes inside a box.

### 2.2 Box audit

| Concept | What was box-like | Result |
| --- | --- | --- |
| A | Rounded panel with an inner photo card and chips | Redesigned |
| B | Tone block inside the board; caption box on the photo | Redesigned |
| C | Floating rounded card for the index | Redesigned |
| D | None after the first fix (links sit on the material) | Kept |
| E | White slab with an inner photo card | Redesigned |
| F | One dark surface, no nested boxes | Kept |

### 2.3 Redesign log

**A — card to shelf.** The panel is now attached to the masthead with no top
radius and no frame. The left gutter names the section and holds the overview
link at its base. The photograph bleeds into the shelf's bottom-right corner.
The chips are gone. The shelf is one surface with three zones, not a box with
objects inside it.

**B — remove the inner boxes.** The audience column lost its tone block and now
uses type hierarchy: maroon group labels, grey links, a wide gutter. The photo
caption lost its dark box and sits on a gradient. The board is still one large
surface, because that is the mega menu architecture, but it no longer contains
boxes.

**C — card to plane.** The index now meets the masthead and bleeds off the right
edge. It has one soft corner at the bottom left and a shadow only on its left
edge. It reads as a sheet of paper pulled over the page, not a floating card.

**E — slab to two layers.** The drawer now has a maroon section strip above a
paper sheet. The strip carries the six section names and ties the menu to the
audience rail. The sheet carries the active links and one bleeding photograph.
The menu now expresses the concept instead of repeating A's shelf.

**D and F were kept.** D's panel already puts links on the material. F's curtain
is one surface with a ladder, and the dock stays as the close control.

---

## 3. Principles check

**Apple HIG.** Clarity: one job per layer. Deference: the page content leads and
navigation floats above it. Depth: one soft shadow and one hairline highlight,
never a stack of shadows. Simplicity: no dividers, no decoration. Flexibility:
each concept has a deliberate mobile form.

**NN/g heuristics.** Visibility of status: trigger labels change (Explore/Close,
Index/Close, Menu/Close) and `aria-expanded` follows. Consistency: one material
system across six architectures. Recognition: labels stay, images support the
label. User control: Escape closes, the dock stays, the page does not jump
except in B, where the movement is the point. Aesthetic minimalism: no ornament
that does not carry meaning.

**Material 3.** Shape scale by size: 11 for controls, 16 for tiles, 24 for
surfaces, 30 for windows, 38 for shells. Spatial relationships use a 4/8 px
rhythm. Motion has one curve and one purpose: the surface arrives from the edge
it belongs to. Layouts adapt by changing the navigation model, not by shrinking
the desktop one.

**Fluent.** Layering is explicit: bar, rail, drawer, sheet. Materials are paper,
warm tone and one translucent layer. Depth is used to separate navigation from
content, not to decorate. Responsive behaviour keeps the same layers in a
different arrangement.

**Gestalt.** Proximity groups links by section. Similarity makes maroon mean
audience in E. Continuity keeps columns aligned across the six. Alignment uses
one grid per concept. Grouping comes from type and space before containers.

**Information architecture.** Primary sections, utility audiences and the Apply
call to action are visually distinct in every concept. B shows the whole map;
A and C show one section at a time; D orders by student need; E separates the
two mental models; F uses position to show depth.

**WCAG 2.2.** Targets are 44 px or larger. Focus is a 2 px gold ring with an
offset. Text contrast is ink on paper or white on maroon. Keyboard order follows
the visual order. Escape closes the active layer. Reduced motion removes travel
and keeps the state change. These are specified in the compositions; they are
not proven by a static image.

---

## 4. Limits of this review

A static composition cannot show focus order, motion, screen-reader output or
real touch behaviour. It also cannot prove contrast on every photograph. Those
checks belong to implementation and to a keyboard walkthrough. The compositions
show composition, hierarchy and material only.

## 5. Decision requested

Approve the six directions, or name the concepts to change. Implementation
starts only after approval.
