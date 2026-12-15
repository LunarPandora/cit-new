# CIT navigation — fifth exploration: six models, working

Status: exploration only. No production code changed.

Open: `docs/exploration/index.html` (the old rounds are `v4.html` and `v3.html`).
Run `python3 -m http.server` in `cit-nav-lab`, then open
`/docs/exploration/index.html`. The six demos work: choose, type, scroll, follow.

Captures: `docs/exploration/shots-v5/`.

## The diagnosis

Rounds three and four changed how navigation looked. Both kept one information
model: six section labels, then their links, then the utilities. Every visitor had
to know the shape of the institution before they could use it, and every concept
was a different arrangement of the same decision tree. That is why six "different"
designs still felt like one design.

The change in this round is not the drawing. It is the model.

## The six models

| # | Model | The visitor's act | What the site answers |
| --- | --- | --- | --- |
| 01 | The Threshold | states a reason | a short path and the three or four pages it needs |
| 02 | The Term | chooses a time | what happens then, with the destinations attached |
| 03 | The Grounds | chooses a place | what stands there |
| 04 | The Catalogue | reads the whole | where they are in it |
| 05 | The Question | types a word | the answer, with everything else removed |
| 06 | The Web | follows a connection | the next useful destination |

Each one is a different way to organise the same 48 destinations. The six official
sections survive in all six, but they are no longer always the front door.

- **The Threshold** begins with "What brings you here?" — six reasons, then a path:
  *To apply → Check steps and costs → Admissions*, with the pages that path needs.
- **The Term** puts the institution on one timeline: Now, this week, this term, next
  year. Deadlines and events come first; sections become filters on time.
- **The Grounds** is a plan. Six zones, and each zone opens its destinations where it
  stands. Position carries meaning.
- **The Catalogue** is the whole institution as one continuous text, in the approved
  order, with a running head in the margin. Nothing opens; you read on.
- **The Question** has no menu. All 48 destinations are already set in the index;
  typing only removes what does not match. "visit" leaves two.
- **The Web** links destinations by meaning, not by tree. You move by following the
  next useful thing; the six sections stay as anchors.

## What is new compared with the last round

- The unit is the navigation model, not the layout. Each model answers a different
  question, so the six cannot collapse into one another.
- The demos are live. You can choose, type, scroll and follow. The behaviour is the
  design, not a description of it.
- No boxes, no buttons, no cards, no panels, no rails. Actions are type. The only
  outlined shapes are building footprints on the plan, and the plan is content.
- The page itself has no document chrome: no plates, no caption grid, no rationale
  blocks. Six full screens and a closing list.

## Checks

- Loaded in Chromium at 1440 and 390 wide. No horizontal scroll.
- All six interactions exercised: intent, term stop, zone, catalogue scroll, query,
  node. No console error.
- Keyboard: every control is a button, a link or the input; the plan zones are
  focusable and open with Enter or Space. Focus is visible in gold.
- Reduced motion is respected.

## Limits

Placeholder links. Screen-reader naming is written but not tested. No accessibility
audit and no contrast measurement. The demos are single screens, not a site. The
content is sample copy built from the real labels.

Next step: choose one model, or two to combine. I would build one prototype of that
choice and test it, not six.
