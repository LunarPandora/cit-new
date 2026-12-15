# CIT navigation — rationale for the six directions

Each direction keeps its own architecture. They share one brand, one content
model and one accessibility contract. Visuals: `docs/mac-direction-v2.jpg`.
Contracts: `docs/accessibility-contract.md`. IA audit: `docs/ia-audit.md`.

Labels never change. Every link is a placeholder. Nothing is implemented.

---

## A — Classic Institutional, the Quiet Portico

**Information architecture.** Two layers in the header. The maroon ribbon
carries the four audience groups and search; the masthead carries the logo, the
six sections and Apply. Opening a section shows that section's items in three
columns, with the section name in a left gutter. Depth: 1 to a section, 2 to an
item, 1 to an audience page, 1 to Apply.

**Visitor experience.** A visitor sees an institution that is orderly and calm.
Nothing moves except the page's own scroll. The menu opens in place, the page
dims a little, and the visitor keeps their spatial position. Best for parents,
alumni and staff who expect a conventional university site.

**Visual hierarchy.** Ribbon, masthead, 60 px headline, photograph, facts,
programmes. In the menu: 38 px section name, summary, three link columns, one
photograph that bleeds into the shelf's corner. No dividers and no chips.

**Interaction model.** A disclosure. The shelf is attached to the masthead, with
a light 10% tint and no blur. Escape, the trigger, or an outside press closes
it. Focus stays on the trigger on open; Tab enters the panel; focus leaving the
panel closes it.

**Accessibility.** Non-modal, so the page stays usable. The tint keeps contrast
and does not hide focused content. The 38 px ribbon is the risk: its items need
44 px hit areas. It is the only direction that can show a section name and its
summary without a dialog.

**Advantages.** Familiar, low cognitive load, strong wayfinding through the
named gutter, no overlay covering the page.
**Trade-offs.** The most conventional of the six. The audience layer is a
second click and, today, does not expose its items (IA-1). The shelf covers the
hero actions, so close-on-focus-out is mandatory.

---

## B — Modern Mega Menu, the Expansive Shelf

**Information architecture.** One board holds the whole map: six sections with
all 32 items, four audience groups with all 16 items, search, and a featured
photograph. Depth: 1 to open, 2 to any item. Nothing is nested behind a second
menu. This is the only direction where every destination is one decision away.

**Visitor experience.** A visitor who does not know CIT's vocabulary can scan
everything at once. The page moves down and the board takes its place, so the
visitor never loses the page; they simply see the map above it. Best for
first-time visitors with a broad question.

**Visual hierarchy.** Pill header, 56 px headline, photograph with one fact
chip, then four zones: audience column, three section columns, tall photograph.
The board is one surface; the audience column is type on paper, not a tone box.

**Interaction model.** A disclosure in normal flow. Explore becomes Close, the
page moves down, focus is not trapped. Escape closes and returns focus. Nothing
is covered, so focus cannot be obscured.

**Accessibility.** The in-flow pattern is the most forgiving: no trap, no
inert, no overlay. The risk is order: the board must follow the Explore button
in the DOM, or focus skips it. The push-down must not move a focused item.

**Advantages.** Best recognition, best for journeys 1, 2, 6 and 7, no recall,
one state label.
**Trade-offs.** Highest simultaneous choice count (48 destinations). On a large
screen it is dense; it needs the type hierarchy to stay scannable. The page
movement is purposeful but is still motion, so reduced motion must remove it.

---

## C — Editorial Minimalist, the Reading Room

**Information architecture.** No section labels at rest. Index opens a plane
that shows six section names and only the active section's items. Utility sits
on one quiet line. Depth: 1 to open, 2 to a section, 3 to an item. The visitor
browses by section name, not by a wall of links.

**Visitor experience.** A reading experience. The page is an article with a
measure, air and one photograph that breaks the measure. The menu behaves like
a contents page pulled over the paper. Best for visitors who arrive to read:
news, stories, vision, research.

**Visual hierarchy.** Centred wordmark, 54 px headline, lede, facts, photograph,
then the plane: 28 px Gotham Narrow names in three columns, links beneath,
utility at the foot. The plane meets the masthead and bleeds right, so it is a
sheet, not a card.

**Interaction model.** A disclosure. The Index button stays visible above the
plane. Moving across the six names changes the links in place, on hover and on
focus. Escape and focus-out close it. No blur; the page stays readable.

**Accessibility.** The plane covers two thirds of the page, so focus-out close
and Escape are required. Names must respond to focus, not only hover. The
utility labels need their items exposed (IA-1). The low-label resting state is
a recognition cost that Search and Apply must offset.

**Advantages.** The most distinctive page composition; excellent for reading;
low visual noise; strong typographic identity.
**Trade-offs.** Worst for recognition at rest: journeys 1, 2, 3, 6 and 7 take
an extra step. It depends on visitors knowing the section names.

---

## D — Immersive Student-Centric, the Field

**Information architecture.** The photograph is the page. A rail of six image
tiles runs down the right edge, ordered by student need: Life at Calvin and
Admissions first, then About, Academics, News & Events, More to Explore. The
panel shows image rows, one active row with its items. Depth: 1 to open, 2 to
an item.

**Visitor experience.** A prospective student sees the campus before reading a
word. The rail is always visible and never competes with the photograph. The
order answers the two first questions — what is life here, and how do I join —
before institutional description. Best for journeys 1, 2 and 5.

**Visual hierarchy.** Photograph, 58 px headline, actions, facts, rail. The rail
is quiet: 44 px tiles, 9.5 px labels, one translucent panel. Photography leads;
navigation is secondary but always present.

**Interaction model.** A disclosure on desktop: the rail opens a panel, the
active row shows items on the material, the rail stays visible. On mobile the
panel is a modal. Escape closes; focus returns to the tile.

**Accessibility.** The main risk is text on photography. Labels and the headline
need a measured scrim, not an assumed one. The panel is a disclosure on desktop
and a modal on mobile; the rail tiles need 44 px targets. The mobile rail
labels must wrap, never truncate.

**Advantages.** Strongest emotional entry; fastest route for student journeys;
photography does discovery work, not decoration.
**Trade-offs.** The weakest for office and contact lookups; the rail is small at
desktop; image-led menus need alt text discipline and a scrim check. Life at
Calvin first is a deliberate departure from institutional order, so it must be
approved as an ordering choice.

---

## E — Split-Level Navigation, the Two Layers

**Information architecture.** Two edges, two mental models. The bar carries the
six sections; the maroon rail carries the four audience groups with their 16
items. The drawer shows a maroon section strip and the active section's items.
Depth: 2 to a section item, 2 to an audience item. Nothing is buried behind the
other layer.

**Visitor experience.** A visitor can choose the question they are asking: "what
does CIT offer?" on the bar, or "what is here for me?" on the rail. The two
never compete on one surface. Best for journeys 3, 6 and 7 alongside 1 and 2.

**Visual hierarchy.** Bar, rail, drawer: 62 px maroon strip with 22 px names,
paper sheet with links, one photograph bleeding to the drawer edge. Maroon
means audience everywhere, so the rail and the strip read as one layer.

**Interaction model.** Two independent disclosures. The bar opens the drawer;
the rail opens its own flyout; neither closes the other by accident. Escape
closes the active layer and returns focus to its trigger.

**Accessibility.** Two disclosures means two `aria-expanded` states and two DOM
orders, each panel after its trigger. Vertical rail labels are visual only; the
DOM text stays horizontal. The strip is white 72% on maroon (6.00:1).

**Advantages.** Best separation of the two mental models; exposes the audience
items; the menu itself expresses the concept.
**Trade-offs.** Two navigation entries can look like two sites. The rail is
narrow at desktop and must not become a decorative stripe. It needs a clear
label ("Information for") in the accessibility tree and visible on hover/focus.

---

## F — Experimental Contemporary, the Curtain

**Information architecture.** No top bar. The dock holds Menu, Search, Apply and
Visit. The curtain shows a stepped ladder of six sections, the active section's
items and one tall image. Depth: 1 to open, 2 to a section, 3 to an item.

**Visitor experience.** A dramatic, memorable entry. One control, always in the
same place. The curtain rises from below and the same dock becomes Close. Best
for a visitor who wants to feel the institution before they navigate it, and
acceptable for journeys 1, 2 and 4 because the dock keeps Apply and Visit
visible.

**Visual hierarchy.** Full-bleed photograph, wordmark, 84 px headline, dock,
curtain. The ladder steps 26 px per section, so hierarchy is shown by position,
not by columns. One tall image anchors the right.

**Interaction model.** A modal dialog. The curtain covers the page, so focus is
trapped and the background is inert. The dock is rendered inside the dialog, so
Close is never outside a modal. Escape and the dock both close; focus returns to
the dock trigger.

**Accessibility.** The modal is required because the curtain covers the page. The
dock inside the dialog is the key detail; without it, the close control would be
behind an inert layer. Ladder links need 44 px targets. The audience layer is
missing (IA-1) and must be added.

**Advantages.** Most distinctive interaction; one obvious control; strong
photographic identity; the dock guarantees Apply and Visit.
**Trade-offs.** Section names are hidden until Menu opens, so recognition is the
weakest of the six. Modal focus management is more complex. The curtain uses
position, which is hard to scan for some visitors; the ladder must stay in a
predictable order.

---

## Cross-direction summary

| | A | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| Best at | Trust and order | Complete map | Reading | Student feeling | Two models | Memorable entry |
| Weakest at | Audience depth | Choice load | Recognition | Office lookups | Two-entry clarity | Recognition |
| Menu pattern | Disclosure | Disclosure | Disclosure | Disclosure / modal | Two disclosures | Modal |
| Audience items | no (fix) | yes | no (fix) | no (fix) | yes | no (fix) |
| Distinctive move | Named gutter | Page moves | Paper plane | Photo rail | Maroon strip | Rising ladder |

Six directions, one contract. The fixes in `ia-audit.md` P1 and P2 are required
for all six. P3, P5 and P6 need approval because they change order or add a
persistent element.
