# Editorial Index × Open Directory — design study

Status: **design exploration only. Not approved. Not implemented. Nothing deployed.**

The homepage, the Open Directory and The Threshold menu now use CIT's published
content and photographs published by CIT. Nothing on the page is invented for the
layout. Every destination is a page CIT publishes today.

Source inventories: `docs/exploration/CONTENT-INVENTORY.md` (inspected 12–13
December 2026) for facts, pages and conflicts, and
`docs/exploration/VISUAL-ASSET-INVENTORY.md` for the expanded photograph record.

## The four discovery methods

| Element | Job | Destination set |
| --- | --- | --- |
| The Threshold menu | Find a part of the institute, then its pages | Six parts, 32 destinations |
| Editorial Index homepage | Meet CIT through its own subjects and voices | 8 subjects, each with contextual links |
| Open Directory | See every public page in one list | 47 destinations in 4 groups |
| Search | Find a named page quickly | `calvin.ac.id/?s=` |

The four surfaces stay separate. All of them lead to the same published pages,
and the menu, directory and homepage use the same URLs.

## Files

- `index.html` — the homepage, built from CIT's published facts and quotes.
- `directory.html` — the Open Directory of real public pages. It is kept as an
  earlier study; the homepage no longer links to it.
- `threshold-menu.js` — the six parts of the institute and their real destinations.
- `site.js` — sticky glass masthead, audience disclosures and reveals.
- `cost-calculator.js` — the cost estimate in the costs section. It reads the
  published 2026/2027 prices and prints the year total.
- `instagram-rail.js` — the two arrows on the Instagram rail. It moves the rail
  by one card and dims an arrow at each end.
- `page-finder.js` — the page search. It reads the same six parts as the menu,
  filters by word, and opens a page on Enter.
- `styles.css` — visual system, the earlier page compositions and the menu surface.
- `rework.css` — the homepage section and component rework. It is linked by the
  homepage only and every rule is scoped to `body.page-index`.
- `home-1440.jpg`, `home-834.jpg`, `home-390.jpg` — full-page captures, refreshed 13 December 2026.
- `home-1440-first.jpg`, `home-834-first.jpg`, `home-390-first.jpg`, `home-320-first.jpg` — first-screen captures.
- `home-1440-stuck.jpg`, `home-834-stuck.jpg`, `home-390-stuck.jpg`, `home-320-stuck.jpg` — the sticky glass bar and the floating shortcuts.
- `directory-1440.jpg`, `directory-834.jpg`, `directory-390.jpg` — full-page captures.
- `menu-1440.jpg`, `menu-390.jpg`, `menu-390-panel.jpg` — the menu open.
- `../../CONTENT-INVENTORY.md` — the content and asset inventory.
- `../VISUAL-ASSET-INVENTORY.md` — the expanded visual asset inventory.

This pass expanded the search beyond the local folder. It inspected
`calvin.ac.id` (home, life, dormitory, facilities, gallery, faculty, programmes,
news and four 2026 stories), `apply.calvin.ac.id` (home, student-life gallery,
dormitory strip, alumni stories) and `campaign.calvin.ac.id` (Calvin Grant,
Beasiswa Misi, XPC). It downloaded and reviewed 45 candidates and selected 13.

Full record: `../VISUAL-ASSET-INVENTORY.md` (source URL, page, original size,
aspect ratio, presentation scale, duplicates, exclusion reasons, rights).

All 17 are local copies in `public/photos/`. The ten programme cards use the
ten images from `apply.calvin.ac.id/assets/images/programs/`, copied to
`public/photos/programs/`. Nothing is hotlinked. They are published by CIT, but
**copyright remains with CIT or the photographer, and no photographer credit,
licence or consent record is published.** Public access is not a reuse licence.
Written permission and consent for recognisable people are needed before any
public use.

## Editorial direction: institutional and confident (13 December 2026)

The homepage now writes in an institutional voice. It speaks about CIT's work
and commitments, not about the visitor's journey. Third person is the default.
“We” appears only where the institution states a conviction. “You” stays in
practical places: the call to action, the cost estimate and the form labels.

- Each section has one coherent paragraph: location, then the planned campus;
  curriculum, then research. Facts are grouped by topic, not by section length.
- Promotional and second-person phrasing is gone: “your faith and your future
  grow together”, “you will find us”, “your first semester can already include
  research”, “see where two graduates have gone”, “everything in one place”.
- The hero descriptor follows the approved direction: technology, business and
  the Reformed Liberal Arts tradition, in Kemayoran, pursuing academic
  excellence without compromising faith.
- Planned work keeps future wording: the BSD campus is “planned” and “will sit”.
  Existing facilities use the present tense.
- Facts, figures, official names, the four value statements and the two alumni
  quotes are unchanged.

## Homepage section rework (13 December 2026)

The homepage sections now follow the three reference sites: Stanford's chapter
lead and stat band, Harvard's feature-then-list rhythm, and UPH's cards with a
circular arrow. The header pill, the audience panels, the Threshold menu and the
footer are unchanged. `rework.css` holds the new layer; the directory page keeps
the earlier design. The full-page JPG captures in this folder show this layer,
refreshed on 13 December 2026 after the record, Instagram and research changes. `directory-*.jpg`
still shows the directory page, which did not change.

- Each section opens as a chapter: a bold all-caps section title in the accent
  colour, one large statement, and the lead sentence where the copy has one. The
  section titles print no number.
- Each section has links to CIT's own pages as cards under the lead, two or
  three across, each with a circular gold arrow. A section with two links gives
  each card half the row. The cards carry no kicker: the title, the note and the
  arrow say what the link is.
- The index band prints the three figures as one stat row, then the contents as
  a numbered two-column index.
- Belief prints four numbered cards. Learning prints the four figures as a stat
  band, then the ten programme pages as cards, split by school and each with the
  programme image from the application site and its published concentrations. Research prints five cards, one for
each group and its remit from the centre's own site, a large grant figure and the
student-research feature. Life opens with a full-bleed
  photograph and a maroon text band, then four route cards. Voices prints two
  quote cards. Costs prints the three routes as cards beside the price card, then
  an estimate panel: a programme, a scholarship grade, a credit load, a year and
  a dormitory switch give a year total. The future campus prints five fact cards
  built only from the published facilities. Its lead frame is the daylight
  rendering of the planned BSD building, with no crop. Two photographs fill the
  two rows beside the copy and the route links: Stephen Tong at the lectern, then
  the crowd at prayer on the excavated ground. Each frame takes half of the
  column, so no empty space is left under a short picture.
  The record prints one feature story, three story cards and an Instagram post.
  The costs section carries the practical routes in a card.
- Tiles are square with a hairline. Only linked tiles take a hover tint, and
  linked tiles carry a circular gold arrow. The cost card and the directory
  entry lose the radius and the shadow.
- The hero now follows the Stanford and UPH approach: one full-bleed
  photograph, one white headline in the lower left, and the institution name as
  a small uppercase kicker above it. The old right-hand maroon panel is gone.
  The slogan is the only headline; the descriptor, the three actions and the
  scroll link sit under it. Below 1024 px the photograph sits above a maroon
  text band.
- No fact changed. The future section now prints its five published figures as
  fact cards instead of a sentence: 4.4 ha, 3,000 people in the hall, 3,000
  students in the dormitory, 1,200 seats in the opera house, 100,000 books.
- The record section runs full width. The feature story keeps its wide frame
  and the three short stories print as three cards in one row from 820 px.
- The black “Applying, costs and visits” strip moved to the costs section, below
  the estimate, where the reader has just seen the price. Same strip: heading
  and note on the left, the five links in two columns on the right.
- Six Instagram posts now sit under the news as one rail that scrolls
  sideways. Each card carries the poster image, the date, a four-line caption
  and the post itself; the captions are copied word for word from the account.
  It starts at 13 November 2026 and ends at 30 October 2026.
- A seventh card closes the rail: the handle, one line of text and “See all
  posts”, which opens `instagram.com/calvinuni`.
- Two arrow buttons move the rail by one card and stop at each end. The rail
  also scrolls by touch, trackpad, arrow keys and its scrollbar. `instagram-rail.js`
  only adds the arrows.
- Instagram shows a login wall to a direct request, so the newest visible post
  (14 November 2026) gave no image or caption. These six are the newest posts
  whose image and caption could be read. Replace them when newer posts are
  available.
- The “Every page” card is gone. The pill carries the search now. It opens a
  sheet over the page, in the manner of the macOS Spotlight: no border, soft 22 px corners, a translucent
  paper fill with a blurred page behind it, one large field, the results below
  it, and the part name beside each result. The page behind it is dimmed and
  blurred. The chosen row is a rounded maroon bar, not a full-width band. It reads the same six
  parts as the menu, so the two lists can never disagree, and it finds any of the
  32 published pages. Cmd or Ctrl and K opens it from anywhere, the arrow keys
  choose, Enter opens the page, Escape closes it. A query with no match shows one
  link to CIT site search. The same panel opens from “Find a page” in the menu
  foot and in the footer.
- The footer is rebuilt on the content of CIT's mockup home. The verse comes
  first: “For the earth will be filled with the knowledge of the glory of the
  LORD as the waters cover the sea.” at clamp(29px, 4vw, 54px), with “LORD”
  in gold, and “Habakkuk 2:14” at 18 px under a 38 px gold rule. It is the
  largest text in the footer by a wide margin. The three column headings are
  22 px sentence case, the links and the address 15 px and the base line 15 px,
  so no label sits alone in small type. The four groups stand in one row from
  1200 px, in two rows from 700, and in one column below that. Their headings
  share one top line, and the Explore pages run down one column, then the next.
  The footer takes no gap of its own: the record section ends on its own
  padding, so the space above the footer is 101 px at 1440 and about 57 px on a
  phone, not the 148–231 px a second section gap used to add. Below a hairline sit four groups: the white
  lockup and the address; the Admissions Center with WhatsApp, cit.to/askcalvin,
  the toll-free number and the email; the seven pages the mockup lists, in two
  columns; and Instagram, YouTube and Facebook. The base line reads “© 2026
  Calvin Institute of Technology. All rights reserved.”, with Find a page, Site
  search and Back to the top at the right. The footer uses the same maroon-ink
  field and gold rule as before, but no rules between the columns.
- A scholarship band sits between the costs section and the future campus. It
  repeats the founder band on CIT maroon: “THE SCHOLARSHIP” in gold, then the
  rector's quote with “kemampuan belajar,” and “kesempatan belajar.” in gold,
  then the name and the role, and his cut-out portrait on the right. The quote
  comes from CIT's scholarship page.
- A founder section now follows the introduction band, before “What CIT holds
  to”. It is a matte black band. The left column prints “THE FOUNDER” in gold,
  the published quote at clamp(26px, 3.3vw, 44px) with “wisdom and
  righteousness” in gold, then the name and the role. The right column prints
  CIT's cut-out portrait with the raised finger, faded at the waist so the suit
  meets the black. Two columns from 760 px; one column above the portrait
  below that. The quote and the attribution come from the CIT homepage, word
  for word.
- The life ledger thumbnails grew from 160 to 208 px from 1000 px up, to 152 px
  from 820 px, to 128 px below that and 112 px below 360 px. The two-column
  ledger now starts at 820 px, not 640 px, so the text keeps its width on a
  tablet.
- The research pair shows students at work: the data-wall photograph from
  `crc.calvin.ac.id` and the CIT laboratory class. Both frames are 3:2 and run
  as two equal columns from 1000 px, stacking below that. The wide centre photo
  is cropped at the sides, where the students sit right of centre. The Young
  Researchers Program ceremony photos were removed: they show a school
  programme, not research inquiry. The Deloitte internship photograph is no
  longer on the homepage.
- Each research group carries a background photograph from
  `apply.calvin.ac.id/assets/images/crc/{ai,qc,rsz,vv,dd}.webp`, and its CRC mark
  from `crc.calvin.ac.id/svg/`, saved in `public/images/research/`. A 0.86 to
  0.94 black gradient sits over the photograph, so the white text stays clean.
- The photograph and the black wash are two layers at `inset: 0` inside the
  card, not a background image on the card. They reach every edge at any
  fractional width, and the 1 px border stays a clean line. When a card opens,
  the wash drops to 0.86 opacity and the paragraph brightens to 0.92 white, so
  the photograph shows more and the text keeps its contrast.
- The card widens first. The text fades in from 0.34 s, after the width has
  almost settled, and fades out at once on close. No line rewraps while it is
  visible.
- Each research group carries its CRC mark from `crc.calvin.ac.id/svg/`, saved
  in `public/images/research/`. The marks are red on the CRC site, so a CSS
  filter turns them white on the black ground. They sit at the top left of the
  column on desktop and above the code on small screens.
- The five research groups form a horizontal accordion from 1000 px up. Five
  equal columns share one row of 280 px. The code and the name sit on the base
  of each column. The pointed column (hover) or the focused column grows from
  about 230 to 390 px, and its paragraph opens above the name. The paragraph
  sits in a 0fr to 1fr grid row, so it opens to its own height and no text is
  cut, however long it is; the column grows with it. Each column takes
  `tabindex="0"`, so the keyboard opens it too, and `:focus-within` shows a gold
  outline. Below 1000 px the groups stay as stacked cards with every paragraph
  shown.
- Matte black is now a ground, not only a text colour. The research section,
  the voices band and the costs section's “Applying, costs and visits” card use CIT's
  near-black ink `#17181c`, with cards at `#101114`, gold section labels and
  white text. Research moved from maroon to matte black; its five group cards
  took the deeper `#101114` and a softer white border. The portrait rings stay
  gold. Maroon, white and gold keep their roles, so the page has four grounds:
  paper, paper-2, maroon and matte black.
- The two belief link cards carry a 128 × 96 photograph on the left (96 × 78
  below 640 px). The Statement of Faith card uses a chapel service photograph
  from CIT's chapel page, so it is not the same picture as the chapel tile in
  the life section. The curriculum card uses the classical-columns photograph
  from CIT's RLAC page. The arrow moves to the right of the text.
- The copy follows the institutional direction at the top of this file. The
  copy audit against CIT’s pages removed “where your faith and your future grow
  together”, “planned for you”, “You live, eat, worship and grow here”, “a study
  desk”, “the rooms students use each day”, “open to you for internships”, “more
  than extra courses” and “Everything in one place”. The dormitory line follows
  `life-at-calvin/`: it is part of the education and required for the first two
  semesters. “24-hour security”, WiFi, laundry, the weekly chapel and the ten
  programmes come from that page and the programme list.

## Photography and composition

The page opens with the photograph, not a title above it. Four young people sit
on the steps of Menara Calvin. The slogan is the headline in the lower left,
over a maroon shade that starts near the middle of the frame. The institution
name is a small kicker above it. The group's faces stay above the headline. At
1024 px and below the photograph and a maroon text band stack, so the type
never sits on a face.

Every photograph keeps its own proportion. The layout sets widths and grid
positions; the browser takes each height from the source file. The only crop is
the hero photograph, a deliberate full-bleed cover. The two alumni portraits are
the square files CIT publishes with the quotes, masked to a circle, so no face is
cut. Full record: part 7 of `../VISUAL-ASSET-INVENTORY.md`.

Below that, the page does not repeat one image–heading–paragraph card. Each
subject has its own photographic form:

| Subject | Photographic form |
| --- | --- |
| Learning | A wide laboratory class at 3:2 and a tall internship portrait at 9:16, set off-axis; the portrait drops below the wide image on desktop |
| Research | A 16:9 laboratory plate at 7/12 beside the Student Research Fellowship note. It is a general laboratory scene, **not** a named CRC project, so it is tied to student research, not to the five CRC groups |
| Life | A 3:2 café plate beside the section introduction. The four routes are a photo ledger: a 3:2 thumbnail beside the name and note, on one hairline each. Then a three-frame sequence at the source ratios: dormitory room (4:3), choir (3:2) and dining hall (3:2). At 1200 px and above the three share one baseline at widths 3:4:5; at 834 the dining hall spans the row |
| Voices | Portrait-led: both cards use the portrait CIT publishes beside each quote, as a 280 px circle. The two portraits share one shape and one size, and no photograph is cropped to fit |
| Future campus | The groundbreaking frame runs the full width. Below it, the copy and the second frame sit side by side. The copy adds the site prayer of 21 August 2020 and the 100-plus design changes, then links to the campus site, its construction page and its gallery. The five figures close the section on one row |
| Public record | One lead news photograph for UKM Day, then the three remaining items as a text ledger |

The images do real work: the opening establishes place and belonging; the
laboratory and internship show two kinds of learning; the café, dormitory,
choir and dining hall show daily life; the alumni photographs tie the quotes to
people; the two groundbreaking frames show the event rather than a render; the
UKM photograph gives the news list a subject.

No photograph prints a caption or a credit line. The page keeps each image
description in `alt` for screen readers and prints no source text over or under
the images.

Images considered and left out:

- **Admissions “CRC” set** (`crc/ai`, `qc`, `rsz`, `vv`, `dd`) and the three
  `whycit` images: stock or generic graphics, not CIT photography.
- **`gallery/9`**: school pupils at a social-work site, not CIT students.
- **`calvin-grant-life3`**: authentic quartet at Aula Simfonia, but the face
  masks date it; the unmasked CIT choir is used instead.
- **XPC photographs**: participants are high-school visitors. They could be
  used only as event photographs with an explicit caption.
- **Gayus portrait, BEM, arts night, retreat, dance, run, badminton, basketball,
  dormitory set, MoU, aerial BSD land**: genuine CIT material, kept in the
  inventory for a later page. The page does not need every good photograph.

## The homepage, subject by subject

| Subject | Content used | Source |
| --- | --- | --- |
| The institution | Motto, Reformed description, Jakarta address, planned BSD campus, 88.8% employment, Rp24.75bn grants, Rp12bn scholarship commitment | homepage, `why/`, `apply.calvin.ac.id` |
| What CIT holds to | Four value statements, verbatim | homepage |
| How learning works | RLAC at 39 credits and about 27%, its four parts, ten programme pages, 38 internship partners | `rlac-cit/`, `undergraduate-program/`, `apply.calvin.ac.id` |
| Research and inquiry | CRC from 2026, five groups with their abbreviations and their remits, Rp24.75bn, SRF grant up to Rp30m and peer-reviewed publication | `apply.calvin.ac.id`, `crc.calvin.ac.id` |
| Life here | Dormitory, free first two semesters, dining hall, chapel, cultural centre | `life-at-calvin/`, `tuition-fee/` |
| What graduates say | Two alumni quotes, verbatim Indonesian, attribution without class years | homepage |
| What a year costs | Single-price table, three grades per school, dormitory price, credit and orientation fees | `tuition-fee/`, 2027/2028 brochure |
| The future campus | 4.4 hectares, 7 August 2026 groundbreaking, planned facilities, 21 August 2020 site prayer, 100-plus design changes | homepage, `apply.calvin.ac.id`, CIT announcement, `bsd.calvin.ac.id/pembangunan/` |
| The public record | Four 2026 news items with dates, each linked | `news-events-2-3/` |
| The scholarship | The rector's sentence “Yang memiliki kemampuan belajar, harus mendapat kesempatan belajar.”, word for word | `beasiswa/` |

The page prints three published figures in the index band under the hero, not a generic hero. It
names ten programme pages and prints no total, because CIT's own pages disagree
on nine or ten. It shows the tuition table because CIT publishes one, and labels
the academic year where the brochure states it.

## Header, typography and surfaces

The whole masthead is one glass panel. It has two tiers and no bar behind it.

- **The top tier** is 40 px inside the pill: the address at the left and the
  four audience groups in the required order — Parents, Alumni, Offices,
  Helpful Links. A hairline separates it from the lower tier.
  Each group is a disclosure button; its panel opens 8 px under the pill as
  the same kind of glass card: the pill's own width and left edge, the same
  8 px blur, the same darker hairline and the same 14 px corner. It holds
  the group name, a one-line purpose and the destinations in two columns.
- **The lower tier** carries the lockup at the left, then the six parts of the
  institute — About, Academics, Life at Calvin, Admissions, News & Events, More
  To Explore — then the search field, and the maroon cap at the right end. There
  is no Apply button in the pill.
- **The six parts** are the same six as the Threshold menu; both read one list,
  so they cannot disagree. A part opens its pages in the dropdown under the
  pill. The open part is the selection: maroon text on a 10% maroon tint with a
  1 px maroon inner line. The first row of the dropdown is the part's own
  opening page, in bold. A second click closes the part, Escape closes it, a
  click outside or a scroll closes it, and ArrowDown moves into the list.
- **The search field** is a small rounded field in the pill: a magnifier, the
  word “Search” and a ⌘K key on one 34 px line, on a light gray fill with no
  border. It opens the page finder. Where the six part labels are on screen
  next to it (1024–1199 px) the field keeps only its icon, so the labels never
  crowd it. It keeps only its icon below 560 px as well. The directory page
  still carries the earlier site-search form.
- **The Threshold control** is the pill's maroon end cap, and it is simple: the
  word “Menu” and three gold bars on one line, centred in the segment. It runs
  to the pill's top, bottom and right edge, with one straight edge where the
  glass ends, so it reads as part of the capsule and not as a pill inside a
  pill. It is the only maroon element in the masthead.
- The pill is a real glass surface: translucent paper at 74%, a light 8 px
  blur, 1.2 saturation, a fine warm-grey hairline, a white top highlight and a
  three-step drop shadow. The border is 1 px with 28% opacity, and 32% when
  stuck. The low blur keeps the page readable behind it; the shadow and border
  keep the pill separate from that page.
- A 116 px band at the top of the screen softens anything that scrolls up past
  the pill. It is a masked 9 px blur with a light paper gradient, it appears
  only when the pill is stuck, and it sits under the pill, so the pill stays
  crisp while the page behind it fades out.
- The floating group starts as a round maroon button with a soft pulse. Pressing
  it opens a small panel above it with three stacked links: Apply Now, Visit
  Calvin and Request Info. Each link has a matching icon and label. Request Info
  uses CIT's Contact link, `https://cit.to/askcalvin`. The panel closes with
  Escape, a click outside, or when focus leaves it. The control appears after
  the hero, and at once on a page that has no hero.
- The panel is a rounded rectangle, not a full capsule: 14 px radius at
  desktop, 12 px below 900 and 10 px below 600. The maroon cap is clipped by
  that corner, so its right end follows the panel's own curve.
- The hero starts at the top of the page, so the photograph runs behind the
  pill on the first screen. No part of the masthead spans the page.
- On scroll the top tier folds away over 260 ms and the pill shrinks from 96
  to 56 px, so only the lockup and the navigation remain. The disclosure panels
  and the six-part dropdown close at the same moment.
- At 1079 px and below the six labels no longer fit, so they leave the pill and
  the Menu cap carries the six parts; the pill keeps the lockup, the search
  field and the menu cap, with the cap at the right end. At 699 px and below the
  address leaves the top tier and the audience groups take the row. At 359 px
  and below the search field leaves the pill for the Threshold foot, so the
  lockup and Menu stay inside one capsule without a compressed label. The
  audience groups scroll sideways with a soft edge where they run out of room.

The homepage now uses the chapter system above, with no numbers on the section
titles; the contents list keeps its 01–08 entries. The directory page keeps the
148 px label rail and its indented content column. The homepage headings use
one scale: 40–88 px, weight 600, line-height 0.98, letter-spacing −0.042em, with
`text-wrap: balance`.
The hero slogan is the headline: white, 30–68 px, weight 500, under the
institution name. The name is now a 12 px uppercase kicker with a gold rule,
so the page has one headline and not two. Section titles are 18–25 px, weight
800, all caps, with −0.038em tracking, in maroon; they turn white on the maroon
research band and the life photo.
The descriptor and intro use 16–20 px; body text 14–16 px. The homepage prints
no source-line notes; provenance stays in the inventory. One rule holds the
small type back: no label sits alone in 10–12 px. The contents heading, the school
names and the link cards read as normal text.
Gotham Narrow is reserved for figures, dates and the chapter numbers.

Surfaces are few and purposeful. The page is paper; the research band and the
Threshold are maroon; the footer is maroon-ink. The cost table and the record
feature card: paper-2, a hairline border, a maroon top rule, a 14 px radius and
a light shadow. The navigation capsule and the dropdowns are
the glass surfaces, with a solid fallback. The Threshold and its menu control
stay solid maroon.

**Rounded-rectangle language.** Four shared radii: 4 px for the focus ring,
6 px for the small controls (utility triggers, the six part labels, the search
icon, Threshold close and back), 10 px for the box buttons, the search
field and the menu trigger, and 14 px for the two feature cards and the pill's
corner. The dropdown takes the pill's radius, so the pair reads as one family.
The pill clips the Threshold cap to its own corner.
The part labels take a 6 px surface, and the cards and menu
surfaces stay rounded rectangles. The floating group is 10 px with 8 px buttons. The hero
panel, research band, Threshold and footer stay full-bleed. The portraits stay
circular. The radii do not change at mobile widths.

**Navigation states.** The six parts show hover as a 9% maroon paper tint with
maroon text, and the open part as a 10% maroon tint with a 1 px maroon inner
line. The floating Apply is solid maroon and deepens on hover. The menu control deepens to maroon-ink
with a 2 px gold inner ring while it is expanded, and the utility triggers keep
their gold underline. No state relies on colour alone to show position.

The capsule blurs the page behind it; on the maroon research band it renders
pale pink, and over the photographs the frames show through as soft bands. The
layout does not depend on the blur: without `backdrop-filter` the capsule falls
back to solid paper.

The floating shortcuts sit in a compact panel above the round button. The three
links stack at every width, with an icon beside each label. The panel fits within
the viewport on small screens. The button pulses gently until opened, and its
pulse stops when open. The control appears after the hero and stands down over
the menu and the footer.

Motion is small and local: the hero settles from 1.045 to 1, the hero copy
rises in four short steps, figures fade up 18 px when they enter the viewport,
the dropdown fades and lifts 10 px over 240 ms and back down on close, the Threshold fades in and its six doors
stagger by 28 ms, its panel steps out in 130 ms and the next part's pages step in over 220 ms, and
it closes with a 220 ms fade before the overlay is removed. A change of part
inside the dropdown replays a 260 ms rise on the new list, so the pages of one
part do not appear in a single frame. The top tier of the
pill folds away over 260 ms and the pill shrinks with it, from 96 to 56 px at
desktop. The top band fades in over 260 ms at the same moment. The floating
button's pulse is the only repeating motion. Nothing parallaxes, and no shadow
or blur is animated. `prefers-reduced-motion` removes all motion.

**Framer Motion was not added.** The study is static HTML, CSS and two local
scripts; it has no React runtime. Adding React and Framer Motion would be a
framework migration, not a visual refinement. The same behaviours are built
with CSS transitions and one IntersectionObserver, and they respect the
reduced-motion setting. The Next.js lab in `cit-nav-lab` already has Framer
Motion for its own routes; this study does not import it.

## The Threshold menu

A full maroon surface: white lockup, one question, six parts of the institute in
large Gotham, and the pages of the chosen part beside them. The question is
**“What are you looking for?”**, and it lives only inside the menu. It asks what
the visitor is looking for, never who the visitor is. The line under it states
what the institute is — technology and business within the Reformed Liberal
Arts tradition, at Menara Calvin in Kemayoran — and then why the menu has six
parts: what CIT holds to, how students learn, and where it is going. It does not
describe the menu itself.

The menu opens from the maroon end cap of the pill, which carries just “Menu”
and the bars. The top tier of the pill is for audiences and offices, not for
sections, so it does not compete with the six parts.

| Part | Opens | Also inside the panel |
| --- | --- | --- |
| About | Calvin in Brief | Vision & Mission, More Than Education, Statement of Faith, RLAC, Calvin Research Center, Partnerships, Future of Calvin |
| Academics | Explore Study Programs | Other Programs, Academic Calendar, Faculty & Mentors |
| Life at Calvin | Student Life | Spiritual Life, Dormitory Life, Student Care, Career & Calling, Campus Spaces |
| Admissions | How to Apply | Tuition & Scholarships, Referral Program, Schedule a Visit, Admissions FAQ, Apply Now |
| News & Events | News | Events, Student Achievements, Gallery |
| More To Explore | Wonder Space | The U Project, Your Next Chapter, Challenge Accepted! |

Nine of the 32 labels have no page on CIT's site yet: More Than Education,
Partnerships, Student Care, Referral Program, Student Achievements, Wonder
Space, The U Project, Your Next Chapter and Challenge Accepted! Those links
open CIT's site search, and the panel says so in one line. Every other link is a
page that returns 200 today.

Shortcuts at the foot: Costs, Visit, Contact, Search, Find a page. At 390 and
320 px they stay in one row.

Keyboard: the parts are tabs with arrow-key movement, Escape closes, Tab stays
inside the menu, focus returns to the Menu control, and the page behind is inert
and scroll-locked. At 720 px and below, choosing a part opens its panel with
“All six parts” to return.

## The Open Directory

Four groups, 47 destinations, all live:

- **Study and programmes** — Undergraduate Program, RLAC, Program Minor,
  Academic Calendar, Foundational Program, Continuing Education, Library, and
  the ten programme pages.
- **Admissions and costs** — Tuition Fee, Scholarship, How to Apply, Admissions
  FAQ, Apply Now, Schedule a Visit, the 2027/2028 brochure.
- **Life and formation** — Life at Calvin, Dormitory, Chapel, Student
  Development, BEM, SOL, Dorm Leadership, Calvin Ambassador, Student Employment,
  Facilities and Services.
- **Research and the institution** — CRC, What and Why CIT, Vision and Mission,
  Statement of Faith, Faculty, Rectorate, Rector's Report, Vocations, News,
  Events, Gallery, future campus, Contact.

The directory keeps the two sites apart: institutional pages sit beside
application pages, but the application pages stay on `apply.calvin.ac.id` and
are marked as external. It has no inline search; “Search every page” goes to the
site search.

## Eight tasks with real destinations

| Task | Path in this design | Status |
| --- | --- | --- |
| 1. Identity | First screen: name, motto, description; three published figures in the index band below | Met by published content |
| 2. Yearly cost | Header Costs (1); 390: Menu → Costs (2). Table on the homepage and on the tuition page | Met: published figures exist, with the academic year caveat |
| 3. Programme | Homepage programme list (1); or Menu → Academics → Explore Study Programs (2) | Met; concentration text still differs between pages (C2) |
| 4. Life and dormitory | Life here → Life at Calvin (1), Dormitory (2) | **Blocked by C4**: the dormitory rule conflicts between pages |
| 5. Visit | Header Visit (1); 390: Menu → Visit (2) | Route is named; the visit destination was not opened in this pass |
| 6. Another visitor | Menu (1) → a second part (1) → its page (1) | Met: the menu changes part in place, and no page is closed to a visitor. At 390, “All six parts” adds one tap |
| 7. 390: costs, search, every page | Search in the header (1); Menu → Costs (2); Menu → Every page (2) | Met at 390 and 320: two taps for Costs and Every page, one for Search; the shortcut row stays visible |
| 8. Directory and search | Directory → Apply Now; Search → Contact | Met; no inline search in the directory |

No task needs an audience to be declared. The menu asks what the visitor wants
to do, the homepage asks nothing, the directory and search accept anyone.

## Content decisions

1. **No invented copy.** Every sentence on the page traces to a CIT page listed
   in the inventory. The page reads as CIT's own site: no source-line notes and no
   study caveats are printed. The provenance stays in this README and in the
   inventory.
2. **No total programme count.** CIT publishes ten programme pages and a
   nine-programme overview. The page lists what exists and prints no number.
3. **Concentrations come from one page.** The cards print the concentrations on
   `undergraduate-program/`, which is the only page that sets them out as a list.
   Five programmes have a second published wording on their own page (C2), so the
   cards may differ from a programme page. CBIO has no entry on that overview, so
   its card prints the two research areas from its own page instead.
4. **No class years in the testimonial attributions.** The two sites disagree on
   the graduation year for both graduates.
5. **No dormitory requirement stated.** The life page says two semesters for
   everyone; the FAQ says the first year, for Christian and Catholic students.
   The page says only that living on campus is part of the education and that
   the first two semesters are free, both of which are supported by the tuition
   page.
6. **Tuition year labelled.** The table itself does not state its academic year.
   The page states the year and links the 2026/2027 brochure.
7. **Quotes stay in Indonesian.** They are published that way; translating them
   would break the attribution.
8. **Old pages are not linked.** `/apply/` (business programmes "being
   prepared"), `/scholarship/` (404) and `/bms-3/` are left out.

## Review items

1. **Task 4 cannot pass yet.** C4 needs one ruling: two semesters for everyone,
   or the first year for Christian and Catholic students. The design follows
   neither until CIT decides.
2. **Task 6 now reads differently.** The pilot plan says “You chose [starting
   point] at the start” and scores the task as “100%”. This design has no
   starting point and no persona selector; the top tier of the pill groups pages
   by audience but asks nothing. Task 6 now means: while the menu is open, find a
   page on a subject other than your first choice. Score it as a page reached,
   not as “100%”. The pilot script needs this change before the study runs.
3. **Task 7 has no Part 5.** The pilot plan measures “no scroll past Part 5”,
   from the old five-part page. Measured in this design at 390 and 320: the five
   shortcut links sit in one row at the bottom of the open menu, inside the
   viewport and outside the scrolling area, in both the list and the panel view.
   Search sits in the capsule at 360 px and above as a field, so it takes one
   tap and typing goes straight in. At
   359 px and below the header carries the lockup and Menu, and Search
   moves to the Threshold foot, so it takes two taps at 320. Apply is in the
   floating control at every width, so it opens with one tap.
4. **Task 5 route.** `cit.to/calvinvisit` is CIT's own campus-visit link. What it
   opens was not inspected in this pass, so the “booking route named” condition
   is unconfirmed.
5. **Programme count.** C1 needs a decision before any page prints a total.
6. **Photography rights and consent are not settled.** The 17 photographs were
   found on CIT-controlled sites, but no licence, photographer credit or model
   consent is published. They are used only in this static study. Before public
   use, CIT must confirm permission for each file and consent for each
   recognisable person. The rights position is in `../VISUAL-ASSET-INVENTORY.md`,
   part 2.
7. **The research plate is not a CRC project.** It is a general CIT laboratory
   scene. The page does not name a research group, grant or project beside it.
   A labelled CRC photograph is still needed if the section should show one.
8. **Five upper-nav destinations have no page.** CIT publishes no page for
   Parent Stories, Alumni Stories, Honor Graduates, LPMI or PPKPT. Those links
   open `calvin.ac.id/?s=` and the panel says so. Replace them with the canonical
   URLs when CIT publishes the pages.
9. **Motion library.** Framer Motion is not used because the study is static.
   If the design moves into the Next.js lab, the same timings can be expressed
   with Framer Motion.

All fourteen conflicts, with a proposed resolution for each, are in
`../DECISION-NOTE.md`. That note is the one page to send to CIT.

## Checks run

- Headless Chromium at 1440 × 900, 834 × 1112, 390 × 844 and 320 × 700:
  `scrollWidth` equals the viewport at every width. Homepage heights: 17,951 /
  20,196 / 25,733 / 27,189. The 320 px pill keeps the lockup and Menu on one
  row; the audience groups keep their order and scroll sideways.
- The cost estimate was driven in headless Chromium. Default: Grade 7, science,
  20 credits, first year gives Rp52,000,000 tuition plus Rp4,500,000 orientation,
  so Rp56,500,000. Switching to DBI and Grade 1 gives Rp34,500,000. Two extra
  credits add Rp1,880,000 a year. The second year removes the orientation fee and
  adds Rp18,120,000 for the dormitory unless the switch is off. No console
  errors, and the panel fits at 320 px.
- The reworked cards at 1440: belief 4 across, programmes 3, research 2, life
  2, learning figures 4, the three masthead figures 3. At 834 belief, programmes,
  research, life and the learning figures take 2 columns; below 640 they take 1.
  Every card keeps its text inside the border, and only linked cards show an
  arrow. No width overflows sideways.
- The header has no surface of its own: no strip spans the page, and the hero
  photograph runs behind the pill. Checked at 1440, 1100, 900, 834, 600, 599,
  390, 359 and 320 px on both pages: no label wraps, no control clips the
  viewport, the pill's edges sit on the page padding at every width, and
  `scrollWidth` equals the viewport.
- A dropdown takes the pill's box: 1184 px wide at 1440 (left and right on the
  pill's edges), 358 px at 390, 8 px below the pill, with the same 14 px corner
  and the same hairline. At 390 it scrolls inside the viewport.
- The search field is a 130 × 34 px rounded control at 1440 (40 px wide below
  560), 10 px after the last part and 8 px before the menu cap. It opens the
  finder sheet, and its right edge stays left of the menu cap at every width.
- Spacing inside the pill is even. The utility line, the lockup row and the menu
  cap all use the same inner padding: 20 px at 1440, 16 px at 899 and below,
  14 px below 700, 12 px at 359. The brand logo and the utility line share one
  left edge (149 px at 1440), each part link carries 12 px on both sides, and
  the menu label sits 20 px from the pill's right edge.
- Every chapter uses one vertical measure: `padding-block` of
  clamp(56px, 7vw, 108px). The research and founder bands had their own values
  (120 and 92) and now match. The index band keeps a tighter clamp(44px, 5.4vw,
  76px) because it is a summary band, and the life band starts at 0 because its
  photograph is full bleed.
- The pill holds both tiers: 1184 × 96 px at 1440, 802 × 86 at 834, 358 × 84
  at 390 and 288 × 80 at 320, with a 40/38/38/36 px top tier and a 54/46/44/42
  px lower tier. Scrolled, the top tier measures 0 and the pill is 1184 × 56,
  802 × 48, 358 × 46 and 288 × 44. The Threshold cap is the pill's right end:
  126 × 54 at 1440, 99 × 46 at 834, 93 × 44 at 390 and 81 × 42 at 320, flush
  with the pill's top, bottom and right edge. Nothing is left outside the pill.
- 49 images load: 32 CIT photographs, ten programme images, five research
  group marks and two logos. No
  broken images, no failed requests, no console errors. Every image has `alt`,
  `width` and `height`. Image transfer at 1440 px, fresh load, is 4.12 MB.
- The two voice portraits are square sources under a circle mask, so their
  rendered ratio equals the source ratio. Every other rendered image ratio also
  equals its source ratio, except the hero photograph (a deliberate full-bleed
  cover). The hero is
  1440 × 810 at 1440, 834 × 469 at 834, 390 × 293 at 390 and 320 × 240 at 320.
  The measured boxes, crops, focal points and resolution margins are in
  `../VISUAL-ASSET-INVENTORY.md`, part 7.
- The hero headline sits in the lower left, over a maroon shade that starts at
  40% of the frame. The group's faces sit below the pill and above the headline
  at 1440, with about 60 px between the pill and the highest face. Below 1024 px
  the photograph and the maroon text band stack.
- Capsule glass: `backdrop-filter: blur(8px) saturate(1.2)`, a 1 px
  `rgba(122, 112, 96, 0.28)` edge (0.32 when stuck), a white top highlight and a 6/22/44 px
  shadow. It computes to `rgba(252, 251, 248, 0.74)` with the top tier open and
  `rgba(255, 254, 251, 0.8)` after it collapses. Viewed over the hero
  photograph, the maroon research band and the life photographs: the frames
  show through, the maroon lockup and the ink labels stay readable, and the
  border and shadow hold the pill off the page. Without `backdrop-filter` the
  capsule falls back to solid paper.
- Rounded language: the navigation pill 14 px (12 and 10 on small screens),
  the dropdown 14 px, `.btn` 10 px, header links and search 6 px, utility
  triggers 6 px, floating action panel 12 px and its links 8 px, cost card and
  Every-page card 14 px, Threshold close/back 6 px. The Threshold cap has
  square corners and is clipped to the pill's own corner. The portrait stays
  50%.
- Navigation states, seen in renders: part hover paints a 9% maroon tint with
  maroon text; the open part draws a 10% maroon tint with a 1 px maroon inner
  line and maroon text; the menu control in its expanded state computes to
  `rgb(58, 2, 3)` with a 2 px gold inner ring. The utility disclosures keep
  their gold underline and gold focus ring.
- The six-part row: 647 px of labels at 13.5 px, from About to More To Explore,
  with the lockup, the field and the cap in one row at 1080 px and above. At
  1080, 1120, 1280, 1440 and 1600 px no label wraps or clips, no control leaves
  the pill and `scrollWidth` equals the viewport on both pages. At 1079 px and
  below the row is gone and the cap takes the pill's right end.
- The part dropdown takes the pill's box: 1184 px wide and 128 px from the left
  at 1440, 1104 px at 1200, 8 px under the pill in both the open and the stuck
  state (pill bottom 104 / 64), with the same 14 px corner and hairline. About
  is 254 px tall and More To Explore 186 px. A click on the open part, Escape,
  a click outside and any scroll close it; ArrowDown moves into the list.
- Header: the upper groups open one panel at a time, Tab enters the open panel,
  Tab from the last link moves to the next group, Escape closes and returns
  focus, and the panel is not clipped at 390 or 320. The rail triggers keep a
  visible gold focus ring inside the 36–40 px rail (`outline-offset: -2px`).
- Threshold: six parts, real destinations, arrow-key switching, Tab trap,
  Escape, focus restore, scroll lock, panel view at 390. The shortcut row stays
  inside the viewport at 390 and 1440.
- Reduced motion: all animation durations are 0.01 ms, no reveal classes are
  added, and the menu closes immediately.
- Floating shortcuts: the labels compute to `writing-mode: horizontal-tb` and
  no transform. The group is 178 × 56 px at 1440 and 834, and 85 × 96 px at 390
  and 320. It appears after the hero, hides when the menu opens and over the
  footer. The floating Apply keeps the 2 px gold focus ring, and it is on screen
  from the first frame on a page with no hero, such as the directory.
- Zero placeholder links. Every external link in the loaded homepage and
  directory points to a live CIT page. The 16 upper-nav destinations and the 23
  page links in the Threshold menu were checked: all return 200. The menu's
  other 9 labels have no page on CIT's site yet, so they open its site search
  and the panel prints one line to say so.
- Threshold menu: six parts, 32 destinations, and the first part open on load.
  Arrow keys move between parts, Escape closes, Tab stays inside, focus returns
  to the menu control, the page behind is inert and scroll-locked, and the panel
  view at 390 shows the part's pages with “All six parts” to return. Viewed at
  1440 and 390.
- Not checked: a screen reader, touch input, Safari and Firefox, or the
  destination of `cit.to/calvinvisit`. The glass blur is vendor-prefixed but was
  rendered only in Chromium, and the expanded menu state was read from computed
  values because the Threshold covers the control while it is open. No app build
  was run, because no app code changed.

## Boundaries

- No audience question, persona selector, decision tree or filter.
- The Threshold keeps one maroon surface, one question, six parts and one panel.
  No card row, no sitemap and no separate mega-menu surface.
- No invented programme, scholarship, figure, testimonial or claim.
- No stock photography beyond the ten programme images that CIT publishes on
  its application site. The Admissions “CRC” and “why CIT” images are excluded
  and recorded in `../VISUAL-ASSET-INVENTORY.md`.
- No hotlinked images. All 27 photographs are local copies with provenance in
  the visual inventory.
- No claim that public access is permission to reuse. Consent and credit are
  still open.
- No change to CIT's websites, no content migration, no deployment.
- No app route, data file, content record or supporting-page change.

The next step is design review, then the content rulings above, then explicit
approval before implementation.
