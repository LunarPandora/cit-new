# CIT navigation — third exploration

Status: design exploration only. No production code was written or changed.
The six implementations in the lab are rejected and stay as they are.

Visual presentation: `docs/exploration/index.html` (open it from the project root,
for example `python3 -m http.server` in `cit-nav-lab`, then
`/docs/exploration/index.html`). It shows every concept at rest, in use and on a
phone, with the full rationale beside each plate.
Captures of each section are in `docs/exploration/shots/`.

---

## 1. What went wrong

The last six concepts differed in colour, position and animation. Underneath they
were the same object: a bar of sections, a panel of links, a hero and a card grid.
I was designing six skins for one navigation, then adding page content to make the
skins look different.

| What was repeated | Why it failed the brief |
| --- | --- |
| A bar of six section names | Every concept still had a horizontal navbar. Moving it down or sideways did not change the model. |
| A panel or drawer of link columns | The opening was a rectangle in all six. Only the geometry of the rectangle changed. |
| An audience rail beside the sections | Audience navigation was an attachment, not part of the architecture. |
| A hero, statistics and photographs | Page styling stood in for navigation design. The navigation was never the subject. |
| Cards, panels and rounded boxes | Layout came from familiar UI parts, so the result read as assembled, not designed. |

## 2. Method and rejection test

I wrote the test before drawing, and applied it to every concept. One idea was
discarded for failing it: a horizontal "filmstrip" of sections that was a navbar
with larger images.

1. **Character.** Could this navigation sit on almost any university site? If yes,
   it is not an answer.
2. **Depth.** Is the difference only colour, radius, position or motion? If yes,
   reject it.
3. **Structure.** Strip the type away and keep only the geometry. Can I still tell
   the six apart?
4. **Use.** Is it genuinely interesting to use, not only to look at?
5. **Clarity.** Does it make the institution easier to understand, not just
   stranger?
6. **Intent.** Does every element have a reason to be there, including the empty
   space?
7. **Identity.** Could it only belong to Calvin Institute of Technology?
8. **Restraint.** Would one more feature, colour or box make it worse? Then stop.

The plates show only enough page to judge the navigation. There is no hero
photograph, no statistics and no oversized headline standing in for an idea.

---

## 3. The six directions

### A — Quiet Portico · the colonnade

Navigation is a threshold you step through, not a bar above the page. The first
screen is a front: six tall openings in a wall. You do not open a menu. You widen
an opening until the screen is that section.

1. **Central idea.** The institute has a front. Sections are openings in it, not
   items on a list.
2. **Architecture.** One plane. A lintel holds the lockup and the three utilities;
   six bays hold the sections; a plinth holds the four audiences.
3. **Spatial composition.** Vertical and full height. Names sit low in tall bays,
   with a short summary inscribed above each. Hairline piers are the only division.
4. **Discovery.** All six names are on screen at rest. Focus makes a bay stand ajar,
   so you see what is behind before you commit.
5. **Primary and audience.** Sections are the wall; audiences are the plinth below
   it and open upward in a short list. Two heights, never one surface.
6. **Interaction.** Widen and commit. Arrow keys walk the bays, Enter widens,
   Escape steps back. No overlay and no focus trap.
7. **Responsive.** Bays become six horizontal bands. A band opens in place. The
   plinth becomes a fixed base with audiences and utilities in two rows.
8. **Why it is not the others.** B hides nothing and opens nothing; A does nothing
   but open. C changes the page into a book; A changes the width of the
   architecture.

### B — Expansive Shelf · the open index

No menu. The site map is the page, set like a printed schedule. This concept has no
expanded state at all.

1. **Central idea.** An institute confident enough to show its whole offer at once.
   Navigation as a printed index, not a set of doors.
2. **Architecture.** Six rows on one plane: name, links in columns, summary in the
   margin. A spine of four audience groups flips the index. Search filters it in
   place.
3. **Spatial composition.** Horizontal reading, row by row, full bleed. Hairlines
   between rows, no boxes. Density is the visual idea.
4. **Discovery.** Nothing is hidden. Scanning replaces opening; typing narrows the
   shelf and dims the rows that do not match.
5. **Primary and audience.** One shelf, two indexes. The audience spine swaps the
   content of the same rows, so the two systems share a structure instead of
   competing.
6. **Interaction.** Two moves: flip the index, filter it. No overlays, no drawers,
   no focus traps, nothing to dismiss.
7. **Responsive.** Tablet keeps the six-name spine and shows a section at a time.
   Mobile stacks the shelf as a document with a sticky six-name bar and a scrolling
   audience strip.
8. **Why it is not the others.** B is the only concept with no expanded state. Every
   other direction depends on revealing something; B depends on arranging
   everything well.

### C — Reading Room · the spread

Navigation is the running contents of a book, and the institution opens as a spread.
The contents live in the margin, at the edge of the text, and are read beside it
rather than pressed over it.

1. **Central idea.** Reading is the primary act. Navigation belongs at the edge of
   the text, in the same material as the text.
2. **Architecture.** A margin column of six names, a measured page and an Index
   control in the outer margin. The control opens a two-page spread.
3. **Spatial composition.** Two pages and a gutter. Contents on the left, the page
   you were reading on the right, held at a narrower measure.
4. **Discovery.** The margin names every section at all times and shows a summary on
   focus. The spread shows every link of the active section, with the current one
   marked by a gold hairline.
5. **Primary and audience.** Audience groups are a line at the foot of the contents
   page, each opening in place. They appear where the contents appear, so they
   belong to the book rather than the chrome.
6. **Interaction.** One open and one close. The page reflows, so opening changes the
   reading condition: measure, position and line length all move.
7. **Responsive.** Tablet lifts the margin to a single line above the page. Mobile
   becomes one page: contents first, then the text, with a Contents fold that stays
   at the top.
8. **Why it is not the others.** C is the only concept that changes the measure of
   the content when navigation opens. A and E re-proportion the screen; C
   re-typesets the page.

### D — Field · the plan

Destinations have places. You travel a route instead of scrolling a list. The screen
is a drawn plan in hairline contours, not a photograph.

1. **Central idea.** An institution is a place. Navigation should use the visitor's
   sense of place, not only their sense of list.
2. **Architecture.** One field, six anchors, one legend. No header and no panel: each
   station opens a caption where it stands.
3. **Spatial composition.** Two dimensions with depth. Contours and a trail instead
   of a photograph; generous empty ground is part of the composition.
4. **Discovery.** All six names are on the field at once, and the trail shows the
   order a visitor might take. Arrow keys or a drag move along it.
5. **Primary and audience.** Sections are the stations; the four audience groups are
   the legend in the corner, opening as a map key. Utilities sit in the same key.
6. **Interaction.** Traverse. A caption is pinned to its station and never covers
   another; focus travels the trail so keyboard and pointer do the same thing.
7. **Responsive.** The plan becomes a vertical route: the trail runs down the page,
   stations alternate left and right, captions open inline. The legend becomes a
   fixed foot bar.
8. **Why it is not the others.** D is the only concept where position, not sequence,
   organises the destinations, and the only one with a route. B lists the
   institution; D places it.

### E — Two Layers · the seam

One screen, two depths, and a seam you move to choose which layer you are in. The
institution and the visitor are two layers of one surface.

1. **Central idea.** The institution and the visitor are two depths of one surface,
   and their balance is the navigation.
2. **Architecture.** An upper layer with the six sections on one line, a lower layer
   with the four audiences, and a seam between them that is the only control.
3. **Spatial composition.** Proportion, not placement. Both layers are always
   present and never overlap; the seam decides how much of each you see.
4. **Discovery.** Both maps are readable at rest: six names above, four groups below.
   Pulling the seam toward a layer reveals that layer's destinations, and the other
   layer stays as a reminder.
5. **Primary and audience.** They are the two layers. Neither can hide the other, so
   a parent never loses the institution and a student never loses the audience
   index.
6. **Interaction.** Pull. The seam is draggable and the arrow keys move it. Its
   position is the navigation state, so the state can be read at a glance.
7. **Responsive.** Tablet turns the seam into a two-position snap. Mobile stacks the
   layers with a pull handle that snaps between them; the compressed layer becomes a
   sticky line.
8. **Why it is not the others.** E is the only concept where navigation is a
   quantity — how much of each layer you see — and the only one where primary and
   audience share one control.

### F — Curtain · the parting

A wall of names, closed by a curtain that parts around your attention. Every
destination is set in one continuous field of type.

1. **Central idea.** The whole site is one field of names behind a curtain. Opening
   is a physical act, not a menu command.
2. **Architecture.** Two ink panels, one paper field. All section links and all
   audience links share the field; the audience column stands at its edge.
3. **Spatial composition.** Depth and fabric. The seam is a slit, not a header;
   parting moves two panels apart and lets one continuous surface show through.
4. **Discovery.** A strip of names at the slit promises what is behind. Dragging,
   pressing Menu or using the keyboard opens the whole field at once.
5. **Primary and audience.** Section names are the large breaks in the wall; audience
   groups are the maroon column: the same field, two scales of type.
6. **Interaction.** Part and release. The curtain springs partly closed on release,
   or stays open when opened from Menu. Escape closes it.
7. **Responsive.** The curtain becomes one ink sheet that pulls up from the bottom.
   The field reflows to one column; the audience column becomes a bar at the foot of
   the field.
8. **Why it is not the others.** F is the only concept with an aperture and a
   continuous field. A opens by widening one bay inside the screen; F opens by
   moving two panels apart over one shared surface.

---

## 4. How the six differ

| Concept | Where navigation lives | What you do | What appears | Audience |
| --- | --- | --- | --- | --- |
| A Quiet Portico | A colonnade of six openings that fills the screen | Widen one opening | The section takes the screen; the other five become a spine | Plinth at the foot, opens upward |
| B Expansive Shelf | The page is the index, row by row | Scan, flip, filter | Nothing: everything is already out | A spine on the right flips the same index |
| C Reading Room | The margin of the text, plus a contents page | Open the spread | A left page of contents beside the narrowed text | Foot of the contents page, opens in place |
| D Field | A drawn plan with six stations and a trail | Travel the route | A caption anchored at the active station | Legend at the corner, opens as a key |
| E Two Layers | Two stacked layers divided by a movable seam | Pull the seam | One layer grows; the other compresses to a line | The other layer, always present |
| F Curtain | One type field behind two ink panels | Part the panels | The whole field at once, through the opening | Maroon column at the edge of the field |

No two rows share a location, an action and a rendering of the result.

## 5. References studied

Inspirations, not templates.

- **Sandberg Instituut, Amsterdam** (Correspondence, 2025). A seven-column grid
  taken from the building; the menu follows the window positions. Taken: geometry
  can come from the institution itself. Used in B and F.
- **Oculi Mundi** (Fabrique, Q42). The menu is a space you scroll through;
  destinations have positions in a world. Taken: spatial navigation instead of a
  list. Used in D.
- **Observatorium** (2001). A grid archive that is also the navigation, with no
  guided path. Taken: the index as the whole experience. Used in B.
- **Stedelijk Museum, Amsterdam** (Mevis & Van Deursen; Norday). Typography instead
  of images; the site itself is the statement. Taken: type can carry navigation
  without decoration. Used in C and F.
- **MUDA, Amsterdam** (Etter Studio). A menu with its own geometry in the middle of
  the viewport. Taken: an opening can be an object. Used in F.
- **Princeton University Art Museum** (Bluecadet). Essay-led pages with exposed
  second-level menus. Taken: reading pages suit an academic institution. Used in C.
- **NYU** redesign. All navigation in one permanent column. Taken: a permanent index
  is workable at institutional scale. Used in C's margin.
- **M+ Hong Kong.** Navigation sits inside the page rather than above it. Taken: the
  navigation can be part of the composition. Used in A and E.
- **Printed matter.** The Whole Earth Catalog index, gallery wall schedules, book
  contents pages. Taken: a page can be an index, and a contents page can be a
  spread. Used in B and C.
- **Architecture.** Carlo Scarpa's thresholds, the Japanese shoji screen, Aldo
  Rossi's colonnades. Taken: a wall can be a doorway, and a screen can be moved.
  Used in A and F.

## 6. Limits and next step

The plates are static drawings in HTML and CSS at brand type sizes. They show
composition at rest and in use, and one responsive state per concept. Motion,
keyboard order, focus behaviour, screen-reader naming and real content are
described, not tested. No concept has been through an accessibility audit or a
contrast measurement. Every destination is a placeholder; nothing navigates.
Tablet is described in text only.

If one direction is approved, or a combination of two, the next step is a single
working prototype of that direction with the real content, then keyboard,
screen-reader and responsive testing. I would not build all six again.
