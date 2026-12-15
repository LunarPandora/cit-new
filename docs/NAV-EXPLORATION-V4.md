# CIT navigation — fourth exploration

Status: visual exploration only. No production code was written or changed.

Presentation: `docs/exploration/index.html`
(old work kept at `docs/exploration/v3.html`)
Captures: `docs/exploration/shots/`
To view: run `python3 -m http.server` in `cit-nav-lab`, then open
`/docs/exploration/index.html`.

---

## 1. Why the third set was still wrong

I removed the navbar but kept the box. The Portico's six bays were rectangles
standing in a row. The shelf was a table. The reading room was two pages. The
band was a coloured strip. The curtain was two panels. The composition was still
built from enclosures, and the type sat inside them as a passenger.

The page that presented them was worse: a stack of bordered plates on a grid, with
eight answers in a two-column block. Even the document about navigation looked
like a component library.

So this round changed the unit of design. The unit is no longer a container. It is
a **geometry**: a line, a sentence, a fold, a stair, a ghost, a circle. Each one
decides where type sits, how the page is divided, and what movement means. If a
concept cannot be drawn as a geometry, it is not an idea yet.

Two rules held:

- No element is a box unless it holds something a box is for (an image, a field).
- Every action is type. Apply, Visit and Search are words, not buttons.

## 2. The six geometries

### 01 — The Line

**One rule across the page. Six names stand on it.**

The institution is a horizon. The page is the space above and below the rule.
The names sit on the rule at uneven intervals, so the line reads as a composed
edge, not a toolbar. Nothing is enclosed and there is no header.

- **At rest:** one hairline, six names, utilities at one foot, audiences at the other.
- **In use:** a gold mark appears on the rule and the links hang below it, like notes
  under a line. The other five names do not move.
- **Audience:** a quiet row at the foot, opening upward in place.
- **Interaction:** slide along the line. Arrow keys move the mark; Enter drops the
  links; Escape lifts them.
- **Responsive:** the line turns vertical at the left edge; names run down it and the
  links hang to the right.
- **Difference:** it is the only concept that never changes the page, only what hangs
  from a rule.

### 02 — The Sentence

**The six sections are one sentence.**

Navigation is reading, and the active word is the one being spoken. The whole
navigation is a paragraph at display size. There is no list, no menu and no
container.

- **At rest:** a paragraph that reads as a sentence, filling the measure.
- **In use:** the active word grows and turns maroon. The sentence reflows around it,
  so the line breaks change. Its links are set as a note under the paragraph.
- **Audience:** a second, smaller line at the foot, opening in place.
- **Interaction:** move through the sentence; the composition changes as you move.
- **Responsive:** the paragraph becomes a column of words; the active word opens its
  links beneath it.
- **Difference:** it is the only concept that reflows as you use it. Nothing else
  moves its own line breaks.

### 03 — The Fold

**One sheet, folded into six diagonal bands.**

The institution is a surface, not a stack of pages. The bands are planes with
creases, not cards. The lockup, the audiences and the utilities are printed in the
left margin.

- **At rest:** six diagonal bands of one sheet, all names visible.
- **In use:** the chosen band opens to a third of the sheet and turns maroon; its
  links are printed on the same plane. The other five close to thin bands.
- **Audience:** printed in the margin as four names, opening on the sheet.
- **Interaction:** open a fold. The plane itself changes colour and size.
- **Responsive:** the sheet flattens; bands stack and the chosen one opens in place.
- **Difference:** it is the only concept built on diagonals, and the only one where
  the opened area is a colour plane rather than a panel.

### 04 — The Stair

**Each section is a step, lower and further in than the one before.**

A diagonal cascade of type with empty ground at the top right and bottom left.
The asymmetry is the composition: nothing is centred, and the page has a direction.

- **At rest:** six treads, each a hairline under a name, stepping across the page.
- **In use:** the chosen tread turns gold, its links hang from it, and the steps below
  move further down. The stair grows as you open it.
- **Audience:** a vertical column at the top right, opening downward.
- **Interaction:** step down. Opening changes the height of the page.
- **Responsive:** the offsets shrink, then the stair becomes a list with hanging
  indents.
- **Difference:** it is the only concept where opening changes the page's height and
  the position of everything below it.

### 05 — The Ghost

**The current section is the ground of the page.**

A giant word sits behind everything. The index is small, at the left. Navigation is
the act of changing the ground. This is the only concept where the largest element
on screen is navigation, not content.

- **At rest:** a ghost word at display scale, an index column, an audience column,
  utilities in the margin. No rules, no containers.
- **In use:** the links are printed in ink over the ghost. The word stays; the index
  changes it.
- **Audience:** a maroon column at the right edge, opening in place.
- **Interaction:** change the ground. Moving down the index changes the word.
- **Responsive:** the word sits behind the top of the page; the index becomes a strip
  at the foot.
- **Difference:** it is the only concept where navigation is the page's texture, and
  the only one where the ground changes.

### 06 — The Dial

**Six sections around a circle. Turn it to bring one to the top.**

A radial composition: one hairline circle, six names on its edge, the active
section's links inside it. The left margin holds everything that is not a section.

- **At rest:** the circle with six names, the active one at the top, its links inside.
- **In use:** the dial has turned. Another name is at the top and the links inside
  have changed. The names travel; the circle stays still.
- **Audience:** a column in the left margin, opening in place.
- **Interaction:** drag the dial, or use the arrow keys.
- **Responsive:** the circle becomes a row of names with a hairline edge, and the links
  sit below it.
- **Difference:** it is the only radial concept and the only one where navigation
  rotates.

## 3. Structural test

| Concept | Geometry | What you do | What changes | Audience |
| --- | --- | --- | --- | --- |
| The Line | one horizontal rule | slide along the line | a note hangs below the rule | row at the foot |
| The Sentence | running text | move through the sentence | the line breaks reflow | second line at the foot |
| The Fold | diagonal planes | open a fold | one band grows and turns maroon | printed in the margin |
| The Stair | descending treads | step down | the page grows taller | column at the top right |
| The Ghost | figure and ground | change the ground | the largest word changes | column at the right edge |
| The Dial | circle | turn the dial | the names rotate; links change inside | column in the left margin |

No two rows share a geometry, an action and a result. Remove the type and the six
drawings are still different: a line, a paragraph block, diagonals, steps, a large
word shape, a circle.

## 4. References studied

- **Sandberg Instituut, Amsterdam** (Correspondence, 2025). A grid taken from the
  building; the menu follows the window positions. Taken: geometry can come from the
  institution. Used in the Fold and the Dial.
- **Oculi Mundi** (Fabrique, Q42). The menu is a space you move through. Taken:
  navigation can be spatial rather than listed. Used in the Line and the Dial.
- **Stedelijk Museum, Amsterdam** (Mevis & Van Deursen; Norday). Typography instead
  of images; the site is the statement. Taken: type alone can carry navigation. Used
  in the Sentence and the Ghost.
- **Observatorium** (2001). A grid archive that is also the navigation. Taken: the
  index can be the whole experience. Used in the Ghost.
- **MUDA, Amsterdam** (Etter Studio). A menu with its own geometry in the viewport.
  Taken: an opening can be an object. Used in the Fold.
- **M+ Hong Kong.** Navigation sits inside the page, not above it. Taken: navigation
  can be the composition. Used in the Line and the Stair.
- **Printed matter.** Book contents pages, gallery wall schedules, the Whole Earth
  Catalog index. Taken: a rule can hold a navigation, and a page can be an index.
  Used in the Line and the Sentence.
- **Architecture.** Carlo Scarpa's thresholds, the shoji screen, Aldo Rossi's
  colonnades, the sundial. Taken: a line, a fold and a circle are structures, not
  decoration. Used in the Line, the Fold and the Dial.

## 5. Limits

These are static drawings in HTML and CSS at brand type sizes. They show the
navigation at rest, in use and on a phone. Motion, keyboard order, focus behaviour,
screen-reader naming and real content are described, not tested. No concept has had
an accessibility audit or a contrast measurement. Every destination is a
placeholder. Tablet is described in text only.

No production file was changed. The lab still holds the rejected build. If one
direction is approved, the next step is one working prototype with the real
content, then keyboard, screen-reader and responsive testing. I would not build six.
