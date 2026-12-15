# CIT navigation lab — design system and exploration boundary

Six concepts for Calvin Institute of Technology. The full reassessment is in
`DESIGN-REVIEW.md`.

**The brand is fixed. The composition is not.**

## 1. Authoritative design system

| Decision | Authoritative source |
| --- | --- |
| Brand colours, type and logo rules | `CIT-Style-and-content/Design Guide/DesignGuide 2025.pptx` |
| Colour codes as tokens | `css/lab.css` (`:root`), transcribed from the guide |
| Type faces and weights | `fonts/` and `cit-nav-lab/public/fonts/`, loaded in `app/globals.css` |
| Official logo lockups | `assets/brand/cit-logo-color.png`, `cit-logo-white.png`, favicon |
| Approved button and control styling | `components/ui/BrandButton.tsx`, from `css/lab.css` and `css/core.css` |
| Page content and labels | `data/page.ts`, `data/navigation.ts` |

Design Guide 2025 values in use: maroon `#800507`, orange `#FCAF17`, grey
`#808285`, blue `#0F4C81`. Shades are those codes mixed to black or white.

Type is **Gotham** and **Gotham Narrow** only, with Book 400, Medium 500–600 and
Bold 700–800. No serif, no monospace, no Google font.

## 2. What varies between concepts

Composition and navigation, together:

- Navigation position: top centre, top line, bottom, left column, hidden, in-flow.
- Header proportions and hierarchy.
- Page measure: 860 px, full bleed, viewport, 300 + wide, 680 px, stepped.
- Menu geometry: drop panel, full-screen spread, type wall, in-column disclosure,
  photo mosaic, stepped wall.
- Image placement and cropping: inset, full bleed, edge bleed, filmstrip, mosaic.
- Type scale and density.
- The relation between navigation and page content.

Each concept owns its page. There is no shared page body.

## 3. What must not vary

- Logo and lockup treatment.
- Gotham type and weights.
- Brand colours and tokens.
- Button styling.
- Section labels and content.
- Accessibility behaviour: keyboard, focus trap, Escape, reduced motion.
- No decorative uppercase labels, no eyebrow labels above headings, no
  monospace, no card grids.

## 4. The six concepts

**01 Classic Institutional — the catalogue.** Centred masthead; one 860 px
column; programmes as a ruled list; one full-bleed photograph; plain drop panel.

**02 Modern Mega Menu — the spread.** Thin masthead; asymmetric 12-column grid;
76 px Gotham Narrow headlines; images bleeding off the viewport edge; full-screen
menu with the section name at up to 120 px.

**03 Editorial Minimalist — the reading room.** 56 px header; 680 px measure;
space instead of rules; one inset photograph, one full-bleed band; menu is a
centred type wall with a switcher row.

**04 Immersive Student-Centric — the field.** Navigation at the bottom of the
viewport, over the photograph; programme filmstrip; menu is a six-tile mosaic.

**05 Split-Level Navigation — the left index.** No top bar; fixed 300 px index
column with disclosure in place; wide content column.

**06 Experimental Contemporary — the band.** Logo on the photograph; a maroon
band of six sections inside the page that sticks; stepped content offsets.

## 5. Shared rules

- Same six primary sections and four utility sections; labels never change.
- Every destination is a placeholder; nothing navigates.
- Tablet rules cascade to mobile; the stepped offsets halve at tablet and
  collapse at mobile.
- One lab shell, one search panel, one floating admissions control.
