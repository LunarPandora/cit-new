# Design review and second direction

## 1. What the six concepts actually shared

I inspected all six files and the shared page body. The failure was structural, not
cosmetic.

| Shared element | Where it lived | Effect |
| --- | --- | --- |
| One page body for all six | `components/concepts/shared/ConceptPage.tsx` | Hero, facts, motto, programs, research, stories, life, news and next step were byte-identical in all six. Only the header changed. |
| One content width | `max-w-[1320px]` everywhere | Every concept had the same measure and the same left and right margins. |
| One hero | `SplitHero` / `PhotoHero` | Text left, image right, or image with text at the bottom. Two options for six concepts. |
| One card grid | Programs as bordered tiles with images | Nine identical boxes in a 3-column grid. |
| One section rhythm | Kicker, title, lede, grid | Every section opened the same way, at the same width, with the same spacing. |
| One label style | 11 px uppercase, wide tracking, maroon | An eyebrow above almost every heading. |
| One menu geometry | Full-width panel or full-screen list | All six menus were a rectangle of link columns. |

The six headers did differ. The six pages did not. That is why the result read as
one template with six headers.

## 2. Decisions discarded

- The shared page body. Each concept now owns its page composition.
- The 1320 px container as the default measure.
- The program card grid.
- The eyebrow label above every heading, and all wide-tracked uppercase metadata.
- The "kicker, title, lede, grid" section rhythm.
- Decorative numbering and category tags beside headings.
- The assumption that a menu is a rectangle of columns.

## 3. Interactions retained

These are functional, not stylistic, and they stay in all six: placeholder links
with spoken feedback, Escape to close, focus trap in overlays, reduced-motion
handling, keyboard access to every menu, one shared search panel, one shared
floating admissions control.

## 4. References studied

| Reference | What it does | What I took |
| --- | --- | --- |
| Harvard GSD, "How a Design School Designs a Website" (Other Means) | They designed the navigation first, then let it set the type scale for the rest of the site. | Navigation and page composition must be decided together, not separately. |
| Stedelijk Museum, Amsterdam (Mevis & Van Deursen identity, Norday) | Type is the material. Large type, play with form, no decorative chrome. | Type as structure: scale and position carry the page, not boxes. |
| Kunsthaus Zürich | Full-bleed image, one centred title, outlined action. Almost nothing else on the first screen. | A hero can be one image and one line of type. |
| M+ Hong Kong (Communication Arts) | No artwork on landing; a giant logo that shrinks on scroll; colour changes with scroll. | Navigation can be an object in the page, not a bar above it. |
| MUDA / Museum of Digital Art, Etter Studio | The menu is a shape in the middle of the viewport; everything around it stays calm. | A menu can have its own geometry and still be quiet. |
| Van Gogh Museum | The homepage scrolls sideways; the palette shifts as you move. | A horizontal strip is a valid way to present a programme list. |
| NYU.edu redesign | All navigation moved to a single left column. | A permanent left index is a real institutional pattern, not an experiment. |
| Sandberg Instituut (Correspondence) | A seven-column grid taken from the building; the menu follows the window positions. | The menu geometry can come from the institution itself. |
| Royal Drawing School (Torchbox) | Quiet restraint, strong drawings, no flash. | Restraint is a design decision, not an absence of one. |
| Princeton University Art Museum (Bluecadet) | Essay-led pages with exposed second-level menus. | Long-form reading pages suit an academic institution. |

Negative reference: the Bowen University acknowledgement page describes exactly the
pattern to avoid — "small labels above headings, thin rules instead of shadows,
calm solid colour bands". That is the template this iteration must leave behind.

## 5. Six independent proposals

Each proposal changes composition, header architecture, menu geometry and the
relation between navigation and page content. Brand stays locked: Gotham and Gotham
Narrow, maroon, gold, grey, ink, paper, the official lockup, the approved buttons.

### 01 Classic Institutional — the catalogue

- **Composition:** one measured 860 px column, left-aligned, text first. No hero
  photograph. Programmes are a ruled list, not tiles. One full-bleed photograph
  arrives after the list as a pause.
- **Header:** a centred masthead. Utility line, centred logo between hairlines, then
  one row of six sections with Apply as a text link at the right end.
- **Menu:** a full-width drop panel of plain link columns under the masthead. No
  photograph, no cards.
- **Navigation and content:** the menu is a table of contents; the page is a
  catalogue of ruled entries.
- **Reference:** Harvard GSD for the navigation-first logic; Royal Drawing School
  for restraint.

### 02 Editorial Asymmetric — the spread

- **Composition:** a 12-column grid used asymmetrically. Headlines at 64–76 px in
  Gotham Narrow, images bleeding off the right or left edge of the viewport,
  captions in the margin. Sections alternate side and never share a width.
- **Header:** a thin masthead line, logo small at the left, sections at the right.
  No utility strip, no Apply in the bar.
- **Menu:** a full-screen spread. The active section name at 56–120 px on the left,
  its links in two columns on the right, one tall image bleeding off the right edge.
- **Navigation and content:** the menu is a spread from the same publication as the
  page.
- **Reference:** Stedelijk Museum for type as material; Kunsthaus Zürich for the
  full-bleed image.

### 03 Photographic — the field

- **Composition:** a full-viewport photograph, then full-bleed image bands with
  captions in the margin. Programmes are a horizontal filmstrip, not a grid.
- **Header:** navigation sits at the **bottom** of the viewport, as a caption bar
  over the photograph. Logo left, sections centre, search and Apply right.
- **Menu:** a full-screen mosaic of six photographic tiles, one per section.
- **Navigation and content:** the navigation is a caption on the image; the page is
  photographic storytelling.
- **Reference:** Van Gogh Museum for the horizontal strip; M+ for image-led landing.

### 04 Left Index — the running index

- **Composition:** a fixed 300 px left column and a wide content column. Images run
  the full width of the content column; text sits in two columns.
- **Header:** there is no top bar. The left column is the header: logo, six sections
  as a large vertical list, utility links, address, Apply.
- **Menu:** the column itself opens. A section expands in place and pushes the list
  down. No overlay, no second surface.
- **Navigation and content:** a permanent index beside the text, like a book.
- **Reference:** NYU for the all-left navigation; Sandberg Instituut for a menu
  geometry taken from the building.

### 05 Reading Room — the type wall

- **Composition:** a 680 px reading measure, centred, with generous space and almost
  no rules. One inset photograph, one full-bleed band near the end.
- **Header:** 56 px. Logo left, the word "Menu" right. Nothing else.
- **Menu:** a full-screen paper wall. Six section names at 40–72 px stacked with
  hairlines; the active one shows its links in the right half. Type only.
- **Navigation and content:** navigation is hidden until asked for; the page is a
  reading experience.
- **Reference:** Princeton University Art Museum for essay-led pages; Royal Drawing
  School for quiet restraint.

### 06 The Band — navigation inside the page

- **Composition:** stepped blocks. Sections are offset horizontally, type runs from
  96 px to 13 px in the same view, images are tall and staggered.
- **Header:** no top bar. The logo and search sit on the opening photograph. A
  maroon band of six sections sits **inside** the page flow and sticks when it
  reaches the top.
- **Menu:** an ink wall of six large words in a stepped arrangement; the active word
  opens its links beneath it.
- **Navigation and content:** the band is a chapter divider in the page, not a frame
  around it.
- **Reference:** MUDA for a menu with its own geometry; M+ for navigation as an
  object in the page.

## 6. Rejection test applied

Each proposal is rejected if it can be produced by changing colour, type size,
radius or button shape in another proposal. The six differ in measure (860 / full
bleed / viewport / 300+wide / 680 / stepped), in header position (top centre, top
line, bottom, left, minimal, in-flow), in menu geometry (drop panel, spread, mosaic,
in-column disclosure, type wall, stepped wall) and in the relation between
navigation and content.
