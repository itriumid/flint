---
name: flint.itrium.id
description: The Rhodonite Specimen, put to work. Itrium's free tools, in the same stone as itrium.id, every one an equal field, laid edge to edge.
colors:
  graphite: '#2b2b2b'
  graphite-surface: '#343434'
  graphite-border: '#474747'
  graphite-raised: '#3e3e3e'
  graphite-raised-border: '#4f4f4f'
  off-white: '#f2f2f2'
  muted-gray-on-dark: '#aaaaaa'
  control-edge-on-dark: '#8a8a8a'
  pastel-pink: '#febfca'
  paper: '#fafafa'
  paper-surface: '#ffffff'
  paper-elevated: '#f1f1f1'
  paper-border: '#e4e4e4'
  muted-gray-on-light: '#6b6b6b'
  control-edge-on-light: '#767676'
  deep-rose: '#c46475'
  rose-text: '#a84d60'
typography:
  tool-name:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '2.25rem'
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: '-0.03em'
  display:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '4.5rem'
    fontWeight: 700
    lineHeight: 1
    letterSpacing: '-0.025em'
  index-name:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '3rem'
    fontWeight: 800
    lineHeight: 1
    letterSpacing: '-0.04em'
  tool-title:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '3rem'
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: '-0.04em'
  part-heading:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1.5rem'
    fontWeight: 800
    lineHeight: 1.33
    letterSpacing: '-0.03em'
  lead-line:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1.5rem'
    fontWeight: 400
    lineHeight: 1.375
  stays-heading:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1.5rem'
    fontWeight: 700
    lineHeight: 1.33
  fact:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1.125rem'
    fontWeight: 400
    lineHeight: 1.375
  start:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1.125rem'
    fontWeight: 700
    lineHeight: 1.55
  step-tab:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '0.875rem'
    fontWeight: 600
    lineHeight: 1.43
  nav:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1rem'
    fontWeight: 600
    lineHeight: 1.5
  minor-heading:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1rem'
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.5
  leaves-heading:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '0.875rem'
    fontWeight: 700
    lineHeight: 1.43
  control:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '0.875rem'
    fontWeight: 400
    lineHeight: 1.43
  label:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '0.875rem'
    fontWeight: 500
    lineHeight: 1.43
  button:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '0.875rem'
    fontWeight: 600
    lineHeight: 1.43
rounded:
  none: '0px'
  focus: '4px'
  sm: '0.5rem'
  md: '0.75rem'
  lg: '1rem'
  xl: '1.5rem'
  full: '9999px'
spacing:
  gutter-panel: '0.75rem'
  gutter-phone: '1.25rem'
  gutter-wide: '2rem'
  part: '2rem'
  part-wide: '2.5rem'
  bar-clearance: '6.5rem'
  field-top-phone: '1.5rem'
  field-top: '2rem'
  field-height: '24rem'
  note-slot: '2.5rem'
  row: '3rem'
  section: '5rem'
  dot: '1rem'
  symbol-nav: '1.25rem'
  symbol-title-phone: '1.75rem'
  symbol-title: '2rem'
  symbol-field-phone: '1.75rem'
  symbol-field: '2.25rem'
  mark: '2.25rem'
  code-width-phone: '9.5rem'
  code-width-tablet: '11rem'
  code-width: '16rem'
  control-compact: '2.25rem'
  touch-target: '2.75rem'
  search-width: '24rem'
  settings-width: '22rem'
  menu-width: '32rem'
  form-width: '36rem'
  tool-width: '42rem'
  content-width: '72rem'
components:
  button-primary:
    backgroundColor: '{colors.pastel-pink}'
    textColor: '{colors.graphite}'
    rounded: '{rounded.full}'
    padding: '0.75rem 1.5rem'
    typography: '{typography.button}'
  start:
    textColor: '{colors.rose-text}'
    typography: '{typography.start}'
  button-secondary:
    backgroundColor: 'transparent'
    textColor: '{colors.off-white}'
    rounded: '{rounded.full}'
    padding: '0.75rem 1.5rem'
    typography: '{typography.label}'
  button-secondary-hover:
    backgroundColor: '{colors.graphite}'
  button-small:
    backgroundColor: 'transparent'
    rounded: '{rounded.full}'
    padding: '0 1rem'
    height: '{spacing.control-compact}'
    typography: '{typography.label}'
  field:
    backgroundColor: '{colors.graphite}'
    textColor: '{colors.off-white}'
    rounded: '{rounded.sm}'
    padding: '0.625rem 0.75rem'
    typography: '{typography.control}'
  tag-chip:
    backgroundColor: 'transparent'
    rounded: '{rounded.full}'
    padding: '0 0.875rem'
    height: '{spacing.control-compact}'
    typography: '{typography.control}'
  tag-chip-selected:
    backgroundColor: '{colors.pastel-pink}'
    textColor: '{colors.graphite}'
    rounded: '{rounded.full}'
  inset-list:
    backgroundColor: '{colors.graphite}'
    rounded: '{rounded.md}'
  field-inverse:
    backgroundColor: '{colors.graphite}'
    textColor: '{colors.off-white}'
    rounded: '{rounded.none}'
    padding: '2rem 2rem 1.5rem'
    height: '{spacing.field-height}'
  field-inverse-dark:
    backgroundColor: '{colors.paper-elevated}'
    textColor: '{colors.graphite}'
  field-step:
    backgroundColor: '{colors.paper-elevated}'
    textColor: '{colors.graphite}'
    rounded: '{rounded.none}'
    padding: '2rem 2rem 1.5rem'
    height: '{spacing.field-height}'
  field-step-dark:
    backgroundColor: '{colors.graphite-surface}'
    textColor: '{colors.off-white}'
  field-page:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.graphite}'
    rounded: '{rounded.none}'
    padding: '2rem 2rem 1.5rem'
    height: '{spacing.field-height}'
  field-page-dark:
    backgroundColor: '{colors.graphite}'
    textColor: '{colors.off-white}'
  tool-name:
    typography: '{typography.tool-name}'
  tool-symbol:
    size: '{spacing.symbol-field}'
  nav-link:
    typography: '{typography.nav}'
    height: '{spacing.touch-target}'
  mark:
    height: '{spacing.mark}'
  tool-row:
    typography: '{typography.nav}'
    height: '{spacing.row}'
  tools-menu:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.graphite}'
    rounded: '{rounded.lg}'
    padding: '1.25rem 1.5rem 1.5rem'
    width: '{spacing.menu-width}'
  tools-menu-dark:
    backgroundColor: '{colors.graphite}'
    textColor: '{colors.off-white}'
  search:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.graphite}'
    rounded: '{rounded.sm}'
    padding: '0.625rem 0.75rem'
    width: '{spacing.search-width}'
    typography: '{typography.control}'
  kind-row:
    typography: '{typography.nav}'
    height: '{spacing.row}'
  code-sheet:
    backgroundColor: '{colors.paper-surface}'
    textColor: '{colors.graphite}'
    rounded: '{rounded.none}'
    width: '{spacing.code-width}'
  code-sheet-empty-dark:
    backgroundColor: '{colors.graphite-surface}'
  panel:
    backgroundColor: '{colors.graphite-surface}'
    textColor: '{colors.off-white}'
    rounded: '{rounded.xl}'
    width: '{spacing.content-width}'
  panel-light:
    backgroundColor: '{colors.paper-elevated}'
    textColor: '{colors.graphite}'
  tool-title:
    textColor: '{colors.graphite}'
    typography: '{typography.tool-title}'
  tool-title-dark:
    textColor: '{colors.off-white}'
  part:
    padding: '{spacing.part} 0'
    typography: '{typography.part-heading}'
  step-tab:
    textColor: '{colors.muted-gray-on-light}'
    padding: '0 0.25rem'
    height: '{spacing.touch-target}'
    typography: '{typography.step-tab}'
  step-tab-current:
    textColor: '{colors.graphite}'
  update-notice:
    backgroundColor: '{colors.graphite-surface}'
    textColor: '{colors.off-white}'
    rounded: '{rounded.lg}'
    padding: '0.625rem 0.625rem 0.625rem 1rem'
    typography: '{typography.control}'
  update-notice-light:
    backgroundColor: '{colors.paper-surface}'
    textColor: '{colors.graphite}'
  bottom-bar:
    backgroundColor: '{colors.graphite}'
    textColor: '{colors.off-white}'
    padding: '0.75rem 1.25rem'
  bottom-bar-dark:
    backgroundColor: '{colors.graphite-surface}'
    textColor: '{colors.off-white}'
  skip-link:
    backgroundColor: '{colors.pastel-pink}'
    textColor: '{colors.graphite}'
    rounded: '{rounded.sm}'
    padding: '0.5rem 1rem'
  segmented-pill:
    textColor: '{colors.muted-gray-on-light}'
    rounded: '{rounded.full}'
    padding: '0 0.875rem'
    height: '2.25rem'
  segmented-pill-chosen:
    backgroundColor: '{colors.graphite}'
    textColor: '{colors.paper}'
    rounded: '{rounded.full}'
  image-row:
    padding: '0.75rem 0'
    height: '7.25rem'
  image-tile:
    backgroundColor: '{colors.paper-elevated}'
    rounded: '0.375rem'
    size: '3.5rem'
  page-sheet:
    backgroundColor: '{colors.paper-surface}'
    rounded: '{rounded.none}'
  page-sheet-waiting:
    backgroundColor: '{colors.paper-elevated}'
  page-number:
    backgroundColor: '{colors.graphite}'
    textColor: '{colors.off-white}'
    rounded: '{rounded.full}'
    padding: '0 0.5rem'
  page-number-dark:
    backgroundColor: '{colors.graphite-surface}'
    textColor: '{colors.off-white}'
  page-control:
    backgroundColor: 'transparent'
    rounded: '{rounded.full}'
    size: '{spacing.control-compact}'
  save-bar:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.graphite}'
    padding: '0.875rem 0 1rem'
  save-bar-dark:
    backgroundColor: '{colors.graphite}'
    textColor: '{colors.off-white}'
---

# Design System: flint.itrium.id

## Overview

**Creative North Star: "The Rhodonite Specimen, put to work"**

The tools are cut from the same stone as itrium.id. That site is The Rhodonite Specimen (`DESIGN.md`
in the `website` repository): a graphite matrix with a pink vein, where gray is the body and pink
marks what a visitor should find. Here the specimen leaves the display case and goes onto the
workbench. The world is the same: Plus Jakarta Sans for everything, graphite and paper, pastel pink
with its two deepenings, flat tonal surfaces, pills and soft corners, one drawn arrow. Only the job
changes. itrium.id persuades; a tool gets out of the way.

The index is Equal fields: every tool (seven today) as a field of the same size, two to a row on
phones and three from 1024px, in the 72rem column, with hairlines between. No metaphor, no cards,
no rounded boxes: the fields are the page. They have square edges and are told apart by tone. The
first is always the inverse of the page (graphite on a light page, paper elevated on a dark one),
the second a tonal step off the page, and the rest the page itself. Each field carries its tool's
symbol, its name, what it does, what leaves it, and its start: a rose action line with the drawn
arrow, its link covering the whole field. On a first visit the fields run A to Z; once tools have
been opened on this device, up to three lead under "Opened lately" and the rest follow under "A to
Z". Flint's name, its line and a search for a tool sit above them, and what never leaves sits on
the page below.
It replaced Featured, then the rest (three tools as full-bleed fields, the others A to Z under
them), which replaced Two halves (two tools, one seam), which replaced the Rantang (#73), the
Device Map (#71) and the line-item strip (#70).

Every page's header holds Flint's mark and name, the tools opened lately on this device (up to
three, most recent first, none before any has been opened) as direct links from 1024px,
and "All tools", one button that opens every tool with a search by name or task, the ones opened
lately on this device first. Switching tools stays one press and a word away however many there
are.

A tool page follows the index. It opens with the tool's title, said as its field says it: the
tool's symbol and its name in the same extra-bold type, the introduction under it. All seven tools
are drawn in this world, with no cards. Split bill's parts are divided by plain lines under
extra-bold headings, items as rows between lines, and below 1024px the bill is made in three steps,
one on screen at a time, with a graphite bar fixed to the bottom of the screen holding the step's
count or total and the way on. The person using it is at a restaurant table with a phone in one
hand and a group waiting, so they do one job at a time and the answer is one tap away. WhatsApp
click-to-chat is the fields, then under a plain line the answer: "Your link", what it opens, a way
to make a QR code for the number, and "Open in WhatsApp" and "Copy link". QR code is a link or any
text, then under a plain line the bare code beside "Your code", redrawn as it's typed, its two
saves, and a short shelf of other kinds (Wi-Fi, contact, email, phone call) whose fields take the
first part's place when picked. Resize and convert images is the settings (a size to fit, a
format, whether to keep a photo's details, and more control folded away), then under a plain line
"Your images", each a row between hairlines with what it was and what it became, and one pink
"Save all". Combine and shrink PDFs is the same settings (a size to fit, one PDF or each page on
its own, the files' details, a password), then under a plain line "Your pages", every page a white
sheet in a grid, pressed to lift it and pressed again where it goes, with the size and one pink
Save held at the bottom of the pages. From 1024px each tool's answer has its own column.

Components are soft and sure-footed, and tactile without being playful. Every control has a round,
generous target that a thumb finds the first time (2.75rem on touch screens) and an edge you can see
(3:1 against every surface they sit on). They feel good to press but never perform. Density on the
index is bold and wide; inside a tool it is calm and working: below 1024px forms sit in a narrow
column of 36 to 42rem, from 1024px a tool takes the 72rem column with its answer beside the form,
and the few things that really are boxes (receipt lines, the adjustments list, a note) sit
one step back with a hairline round them.

Light and dark are equal. Each follows the visitor's system unless the footer says otherwise, and
neither is a courtesy version of the other: every new pairing is designed and checked in both. The
system refuses what itrium.id refuses: generic SaaS ornament (gradient text, icon-card rows,
invented numbers), drop shadows on anything but what floats (an open list, a lifted page), pure black and white, decorative
pink, and small labels above headings. It refuses what only a tool can get wrong: a hero that pushes
the tool off a phone screen, and state shown by color alone. And on the index it refuses what the
owner has turned down four times over: anything that reads as a receipt (dashed lines, gray-on-paper
monochrome, a narrow column, rows of entries), any metaphor (a map, a food carrier), and a column of
stacked rounded boxes. On Split bill the owner turned down the same stack: "too many boxes".

**Key Characteristics:**

- One stone with itrium.id: the same tokens, typeface, radii, button shapes and arrow.
- The index is every tool as a square-edged field of the same size in the 72rem column, two to a
  row on phones and three from 1024px, hairlines between.
- The first field is the inverse of the page in both themes, the second a tonal step off it, the
  rest the page itself. Tones go to positions: A to Z on a first visit, the tools opened lately
  first after that.
- From 1024px the tools' names lead the page, a step above Flint's own name; below it, where the
  fields are half the width, Flint's name leads (see the Tools Lead Rule).
- Each tool has one fixed symbol, drawn in the text color, the same in the header, in "All tools",
  in its field and over its title.
- Pink only at one primary action per tool view, focus and the mark. The index has no pink button:
  each field's start is a rose action line with the arrow.
- The header is the mark, the tools opened lately from 1024px, and "All tools": a dialog with a
  search, "Opened lately" and A to Z.
- A tool page opens with its title: the tool's symbol and its name in extra-bold type, as in its
  field, and the introduction under it.
- Split bill has no cards: parts between plain lines, items as rows, three steps below 1024px with a
  graphite bar at the bottom, and two columns from 1024px.
- WhatsApp click-to-chat, QR code, Resize and convert images and Combine and shrink PDFs have no
  card: the fields, a plain line, then the answer, in its own column beside a vertical line from
  1024px. White sheets are for what is printed or sent: QR code's code, and the PDF tool's pages.
- Light and dark are equal. Both follow the system, unless System, Light or Dark is chosen in the
  footer.
- Flat surfaces with tonal steps. The only shadows are under the open searchable list and a page
  lifted to be moved; "All tools" is set apart by its backdrop, not a shadow.
- Every control has a 3:1 edge (`--control-border`), a target at least 2.75rem tall on touch
  screens, and 16px text on touch screens so iOS doesn't zoom.
- Motion is CSS only and off under reduced motion.

## Colors

Rhodonite, as itrium.id applies it, plus the two edge grays that the tools' controls need. The
tokens live in `src/app.css`: the palette's `--bg`, `--surface`, `--elevated`, `--border`, `--text`,
`--muted`, `--accent`, `--on-accent`, `--accent-edge` and `--focus` from `@itrium/palettes`, and the
site's own `--control-border` and `--accent-text`. Each swaps value between dark and light, by the
device's setting unless the footer's choice says otherwise. The `--inverse-*` variables hold the
other theme's values on the root, and the index's first field takes them (the rules on `.tool-field`
in `src/app.css`); the `.graphite-bar` scope sets them to dark mode's for Split bill's bottom bar
on a light page. The binding rules are in the handbook's `itrium/brand.md`.

### Primary

- **Pastel pink** (`pastel-pink`): the accent, always as a fill. The primary button, the selected
  tag chip, the selection highlight, the skip link, and Flint's mark, the stone itself. On graphite
  (including the index's first field on a light page) it's also the focus outline, the line of a
  state, and pink text, such as that field's start.
- **Deep rose** (`deep-rose`): pink as a line on light backgrounds (`--accent-edge`). The edge of
  a selected chip, an unsure receipt line, a note's edge, and a field with a problem in it. It
  reaches 3:1 on white.
- **Rose text** (`rose-text`): pink as text on light backgrounds (`--accent-text`). Action lines
  with the arrow, such as the index's starts ("Split a bill"), the tools elsewhere, a bill shared
  from this device, and WhatsApp
  click-to-chat's "Make a QR code for this number". 4.8:1 on paper elevated, 5.4:1 on white: AA
  with little headroom, so never put it on a pink tint.

### Neutral

- **Graphite** (`graphite`): the dark page, the field fill and inset lists in dark mode, light
  mode's text, the text on pink, always, and the ripples cut into Flint's mark. On a light page it
  is also the index's first field and Split bill's bottom bar.
- **Graphite surface** (`graphite-surface`) and **graphite border** (`graphite-border`): in dark
  mode, the floating list, the update notice, dividing lines, Split bill's bottom bar on a dark
  page, the error page's panel, the index's second field, a hovered button on the page, and QR
  code's empty sheet, which waits in this gray rather than glaring white.
- **Graphite raised** (`graphite-raised`, the palette's elevated gray) and **graphite raised
  border** (`graphite-raised-border`): inside the error page's panel in dark mode, what steps up
  from it and its dividing lines. The raised border (#4f4f4f) is the one structural gray outside the
  palette, used only there (`.band` in `src/app.css`), a step above graphite raised.
- **Off-white** (`off-white`): text on graphite, including the index's first field on a light
  page.
- **Muted gray on dark** (`muted-gray-on-dark`) and **muted gray on light**
  (`muted-gray-on-light`): secondary text such as Flint's line, "What leaves it", introductions,
  hints, what each tool does in a list of tools, what each kind is for on QR code's shelf, the
  footer. Each field takes the one for its own ground, not the page's.
- **Control edge on dark** (`control-edge-on-dark`) and **control edge on light**
  (`control-edge-on-light`): the border of every field, button, chip and floating list
  (`--control-border`). They reach 3:1 against the page and every surface on it, where the softer
  border colors don't.
- **Paper elevated** (`paper-elevated`, `--elevated`): a step down from paper. The index's second
  field on a light page, its first on a dark page, a hovered button on the page, and the error
  page's panel in light mode. Every text and line color still passes on it: text 12.5:1, muted
  4.7:1, rose text 4.8:1, control edge 4.0:1.
- **Paper** (`paper`), **paper surface** (`paper-surface`) and **paper border** (`paper-border`):
  light mode's page (and field fill, and the index's fields from the third on), the floating list
  and the update notice, and dividing lines, including the hairlines between the index's fields, the
  lines between Split bill's parts and items, under its step bar, between a tool's fields and its
  answer, and between the rows of a list of tools or kinds.
- **"All tools":** the page's own colors (`tools-menu`), full screen on a phone and a panel with a
  `--border` hairline from 640px that steps up to `--surface`, over a backdrop of the page's own
  color at 85%, which fades the page behind it in either theme. No black, and no dimming.
- **The code's sheet:** QR code's code is graphite on a white sheet in both themes (`code-sheet`),
  the one white surface on the site, because scanners read dark on light and that is what prints.
  Until there is a code, in dark mode it waits in graphite surface (`code-sheet-empty-dark`) with a
  square in paper elevated (graphite raised in dark mode) where the code will be.
- **The pages' sheets:** on Combine and shrink PDFs every page is drawn on a white sheet
  (`page-sheet`) in both themes, for the same reason: it is the document as it will be sent. Until
  its picture is drawn, a sheet waits in `--elevated` (`page-sheet-waiting`). The page's number on
  it stays dark in both themes, since it sits on the white sheet, not on the page: it takes Split
  bill's bar's `.graphite-bar` scope, graphite with off-white numerals on a light page
  (`page-number`) and graphite surface on a dark one (`page-number-dark`).
- **The text color as a line:** the current step's 3 px underline, and the underline under the
  current page's link.

### Named Rules

**The Vein Rule.** Pink marks something: the primary action, focus, what's selected, or the way
onward. If you can't say what a pink element marks, it should be gray. Pink means one thing at a
time, which is not the same as one element. In a tool, one pink button per view. The index has
none: each field's start ("Split a bill", "Chat with a number", "Make a code") is a rose-text
action line with the arrow, since six pink buttons would give pink six meanings on one screen.
Rose-text action lines also serve the tools elsewhere, a shared bill and WhatsApp's hand-off to QR
code as their way onward, and nothing else on the index is pink but focus and the mark (and the
first field's start on a light page, where rose text turns pink on graphite).
The fields, the search, "All tools", the tool symbols, a tool's title, the step bar, the shelf,
the code, and the PDF tool's sheets, their numbers and the places to put a lifted page are never
pink. On Split bill below 1024px the bar's "Next" counts toward
the view: it is outlined until the step's own work has started (nobody added on step 1, nothing on
the bill on step 2), so the step's own pink action ("Scan or paste a receipt") isn't doubled.

**The Inverse Field Rule.** The index's first field takes the colors of the theme the page is not
in, every one of them, from the `--inverse-*` variables kept on the root by theme: on a light page
graphite, with off-white
text, muted gray on dark, pink focus, pink edges and pink text, and the dark control edge; on a dark
page paper elevated, with graphite text, muted gray on light, deep-rose edges, rose text, graphite
focus, and the light control edge. Nothing inside it reads the page's own colors. The owner chose
this on 2026-11-24 and accepted its cost: a bright band across a dark page, in exchange for fields
told apart strongly in both themes. The second field takes the page's own colors on a step off it
(`--step-bg`: paper elevated, or graphite surface on a dark page), and the rest are the page. Which
field is first goes by position: the first A to Z on a first visit, the tool opened last after
that. The contrast for each pairing is in the comment above the variables in `src/app.css`.

**The Graphite Bar Rule.** Split bill's bar at the bottom of a phone's screen is graphite on a light
page, with every color inside it from dark mode (the `.graphite-bar` scope: off-white text, pink
focus and edges, the dark control edge), like the index's first field. On a dark page it does not invert:
it stays dark, a step up to graphite surface, because a bright band held under the thumb at a dim
table is too much.

**The Two Borders Rule.** `--border` is for lines nothing depends on, such as dividing lines and
the edges of inset lists, the code's sheet and the "All tools" panel. Anything a person has to find
in order to use it gets `--control-border`.

**The Graphite Text Rule.** Text on pink is graphite, never white. On light backgrounds pink text
is rose text and pink lines are deep rose. Pastel pink is never text or a line there. A checked box
or radio button takes the text color, not pink, so it never competes with the next action.

**The Every-Surface Rule.** Contrast is checked on every surface text sits on: page, inset
list, note, the bottom bar, update notice, the "All tools" panel, the error page's panel, and each
of the index's field tones in both themes. Text needs 4.5:1. Focus outlines, control edges and
state lines need 3:1. The tightest are the index's first field on a light page (control edge 3.7:1) and on a dark
page (muted 4.7:1, rose text 4.8:1).

## Typography

**Display Font:** Plus Jakarta Sans Variable (with `ui-sans-serif, system-ui, sans-serif`)
**Body Font:** Plus Jakarta Sans Variable, the same file

**Character:** One variable typeface from the Indonesian foundry Tokotype carries every role, the
same as on itrium.id. Hierarchy comes from weight and size alone: extra-bold, tightly tracked tool
names, bold headings in sentence case, and plain, readable working text. It's
served from the site itself.

### Hierarchy

- **Tool name** (`tool-name`): a tool's name in its field on the index, extra-bold at -0.03em,
  1.05 line height, under its symbol, underlined while the field is hovered, broken inside a word
  only when it must be. 1.25rem (20px) on phones, 1.875rem (30px) from 640 px, and the token size
  (36px) from 1024 px.
- **Display** (`display`): the error page's heading. 3rem on phones, the token size from 640 px.
- **Index name** (`index-name`): "Flint", the index's `h1`, extra-bold at -0.04em, a step below the
  tools' names from 1024 px (see the Tools Lead Rule): 2.25rem (36px) on phones, the token size
  (48px) from 640 px, 2.25rem (36px) from 768 px, and 1.875rem (30px) from 1024 px.
- **Tool title** (`tool-title`): a tool's name at the top of its page, the `h1`, extra-bold at
  -0.04em and 0.95 line height like its name in its field, 0.75rem under its symbol, with the
  introduction 0.75rem under it. 2.25rem (36px) on phones, the token size (48px) from 640 px.
- **Part heading** (`part-heading`): the heading of each of Split bill's parts ("The bill",
  "People", "Items", "Charges and adjustments", "The split"), "Your link" on WhatsApp
  click-to-chat, "Your code" and a picked kind's name on QR code, "Your pages" on Combine and
  shrink PDFs, and "All tools" over its
  dialog, extra-bold at -0.03em, 1rem above the part (0.5rem above "Your link" and "Your code"). A
  count beside it ("People (4)") is muted and regular weight. QR code's shelf takes the same voice
  a size down (1.125rem, -0.02em): it's an offer, not a part.
- **Lead line** (`lead-line`): Flint's muted line beside its name (under it when they don't fit),
  at most 36rem wide, 1.125rem on phones and the token size from 640 px. What a tool does, in its
  field, takes the same voice smaller, in the text color: 0.875rem on phones, 1.125rem from 640 px.
- **Stays heading** (`stays-heading`): "Nothing else leaves", under the fields. 1.25rem on phones,
  the token size from 640 px.
- **Fact** (`fact`): the three facts under the fields, 1rem on phones, the token size from 640 px;
  and what leaves a tool, in its field, 0.875rem on phones and 1rem from 640 px.
- **Start** (`start`): the label of a field's start on the index, a bold rose action line with the
  arrow, 0.875rem on phones and the token size from 640 px.
- **Step tab** (`step-tab`): the three steps' names in Split bill's step bar, semibold, never
  wrapping, 0.8125rem (13px) below 400 px so the three fit on the narrowest phones.
- **Nav** (`nav`): the header's links to the tools, semibold, each with its symbol; and a tool's
  name in a row of tools (the index's search, "All tools") and a kind's name on QR code's shelf.
- **Initial** (no token): the letter over each group in "All tools"'s A-to-Z list, extra-bold,
  1.25rem, there only once a letter holds two tools; hidden from screen readers, since the names
  under it say it.
- **Page number** (no token): the number on each of the PDF tool's sheets, bold 0.75rem tabular
  figures on its graphite pill, turned back upright when the sheet is turned; hidden from screen
  readers, since each page's name says it.
- **Minor heading** (`minor-heading`): the heading of the tools on sites of their own, under the
  facts, and "Opened lately" and "A to Z" over the index's fields, bold at body size.
- **Body** (`body`): a tool's introduction (at 1.625 line height under its title, muted, or in
  the text color at medium weight in a friend's view of a shared bill), and running prose.
- **Leaves heading** (`leaves-heading`): "What leaves it", bold and muted at 0.875rem, 0.75rem on phones
  and the token size from 640 px, heading the fact it sits over in each field on the index; and "Opened lately" and "A to Z", heading their lists
  in "All tools".
- **Control** (`control`): field text, chips, notes, hints, amounts, the bottom bar's lines and
  the shared bill's line in Split bill's field, at 0.875rem. On touch screens field
  text rises to 1rem (`pointer-coarse:text-base`) so iOS Safari doesn't zoom the page.
- **Label** (`label`): field labels, secondary and small button labels.
- **Button** (`button`): the primary button's label, semibold.

Amounts that line up or change in place (counts, the bottom bar's total, the shares, the PDF
tool's pages and size) use tabular figures.

### Named Rules

**The One Typeface Rule.** Plus Jakarta Sans does everything. Never add a second family, and never
load a font from another domain.

**The Tools Lead Rule.** On the index from 1024 px, the tools' names (36 px) are the largest type
and Flint's own name (30 px) a step below them. Below 1024 px the fields are half the width and
their names are set to fit two to a row (20 px on phones, 30 from 640 px), so Flint's name (36,
48 from 640 px, 36 from 768 px) leads there: the fields lead by their tone and their number, not
their size. A new size for one is a new size for the other. On a tool page the tool's title is the
largest type, in the same extra-bold voice.

**The No Kicker Rule.** A heading is the first thing in its block. No eyebrow, category label,
small uppercase heading or back link sits above it. Nothing here is set in uppercase. A line that
says more about a heading goes under it or beside it, as Flint's line does. A field's symbol sits
above the tool's name, but it is the tool's picture, not a label; an A-to-Z initial sits beside or
above the names it groups, and is hidden from screen readers.

## Layout

- **Widths:** the header, the footer, the index's fields, Flint's name above them and the facts
  below them sit in the 72rem content column (`content-width`). The error page's panel is the same width, inset from
  the viewport by 0.75 to 1.25rem (`gutter-panel`). Below 1024 px a tool sits in a narrow working
  column: 36rem (`form-width`) for WhatsApp click-to-chat, QR code, Resize and convert images,
  Combine and shrink PDFs, Pick at random and Make a password, 42rem (`tool-width`) for Split
  bill. From 1024 px all seven take the 72rem
  column, the answer in its own column beside the form.
- **Gutters:** 1.25rem on phones (`gutter-phone`), 2rem from 640 px (`gutter-wide`).
- **Header:** one row in the 72rem column, 1.5rem above and below: the mark and "Flint" on the
  left; on the right the links to the tools opened lately, 2rem apart, from 1024 px only, then
  "All tools".
  Below 1024 px the row is the mark, the name and "All tools", nothing else.
- **"All tools":** a modal dialog. On phones it fills the screen (`100dvh`), padded 1.25rem; from
  640 px it is a centered panel 32rem wide (`menu-width`), at most 80% of the screen's height,
  padded 1.5rem at the sides. The heading and "Close" share the top row, the search under them,
  and the lists scroll on their own under the search.
- **Rhythm:** a tool page ends with 5rem of space (`section`); the index with 4rem on phones and
  6rem from 1024 px. Split bill's parts are 2rem above and below their dividing line (`part`),
  2.5rem from 1024 px (`part-wide`), the first with none above. WhatsApp click-to-chat's fields sit 1rem
  apart, with its answer 1.25rem under the line below them. Fields and their hints step in 0.5rem to
  1rem.
- **The fields (index):** every tool, one field each, in a grid in the 72rem column under a
  `--border` hairline: two equal columns below 1024 px, three from 1024 px, where each field is at
  least 24rem tall (`field-height`). The grid has no padding of its own, so on a phone the fields
  run to the screen's edges, and on a screen wider than the column the grid is inset with it. A
  field's content is padded 1rem at the sides on phones and 2rem from 640 px, where the outer
  fields' content lines up with the header's; 1.5rem at the top on phones (`field-top-phone`),
  2rem from 640 px (`field-top`), and 1.5rem at the bottom. Each field draws a 1 px `--border` line
  on its right and below as a shadow into a 1 px gap, and the grid clips the lines past its edges.
  Once tools have been opened on this device, "Opened lately" and "A to Z" each take a full row
  between the same hairlines.
- **Inside a field:** the symbol (1.75rem on phones, 2.25rem from 640 px), the name 0.75rem under it
  (1rem from 640 px), what the tool does, "What leaves it" and the fact, for Split bill a line for a
  bill shared from this device, then the start, pushed to the bottom of the field (`margin-top:
auto`) with at least 1.25rem above it, so the starts of a row line up.
- **Above the fields:** Flint's name and its line share one baseline, 2.5rem apart, and wrap when
  they don't fit; the search sits under them, at most 36rem wide. From 1024 px the search sits
  beside them on the right, 24rem wide (`search-width`), held at the top of the row, so the field
  stays put and its answers only ever grow downward.
- **Below the fields:** "Nothing else leaves" and its three facts, in three columns from 768 px, 2.5rem apart; then, past a hairline, the tools on
  sites of their own and "Read the source", side by side and wrapping.
- **What the browser remembers:** read after the page loads from what the browser already keeps,
  never stored or sent. A bill in progress in this tab lives on the device, so it is said in Split
  bill's field, in place of what the tool does ("Your bill in progress: 3 people, 5 items, Rp
  459.250."), and the start says "Continue your bill". A bill shared from this device is what left
  it, so it is said under what leaves it, with a rose-text action line to it. Both arrive into
  space kept for them (see the Kept Space Rule). The tools opened lately (ids only, under
  `flint-recent-tools` in local storage) are read before the page is drawn, by `static/theme.js`,
  to order the fields, and again when "All tools" opens.
- **First viewport:** at 1440 by 900, 1280 by 800, 1024 by 768 and on a 390 by 844 phone, the
  header, Flint, its line and the search, and the first row of fields with their starts, belong on
  the first screen; Flint and its line sit tighter from 1024 px (1rem above, 1.5rem below) to make
  room.
- **Tool page:** the header, then the tool's title (its symbol, its name and the introduction,
  nothing else), its padding inside the tool's own width so it lines up with the header and the
  tool, 0.5rem under the header on phones and 1.5rem from 640 px, then the tool 1.5rem under it. No
  closing panel.
- **Split bill below 1024 px:** three steps, one on screen at a time: "Who's here" (People), "What
  you had" (The bill's receipt button, Items, then Charges and adjustments, the currency last), and
  "Everyone's share" (the split, who paid on top, and the share buttons). Under the title, the step
  bar; at the bottom of the screen, the bar with the way on. Each part says its step
  (`data-step`) and the others are only hidden (`max-lg:hidden`): nothing leaves the page, so a
  field keeps what's typed in it across steps. Within step 2 the receipt button leads straight into
  the items, with no line between. A step shows from its top: going to one focuses its first
  heading and scrolls to the top.
- **Split bill from 1024 px:** two columns in the 72rem width, no step bar and no bottom bar. The
  bill on the left (The bill, People, Items, Charges and adjustments, between lines); the split on
  the right in a 26rem column that stays in view (sticky, scrolling on its own when it's taller than
  the screen) and updates as the bill changes. Before any item, the column holds one muted line
  saying the split will show there.
- **WhatsApp click-to-chat:** below 1024 px, the fields (country, number, and "Add a message" or
  the message), then a hairline, then the answer: "Your link", what it opens, the line to make a QR
  code for the number, then the two actions. On a 390 by 844 phone the fields and both actions are
  on the first screen. From 1024 px, two equal columns in the 72rem width, lined up with the
  header: the fields on the left, 4rem clear of a vertical hairline, and the answer on the right,
  4rem in from it.
- **QR code:** below 1024 px, the first part (a link or text, or the picked kind's fields), the
  note slot under "Link or text", then a hairline, then the code on the left (9.5rem wide on
  phones, 11rem from 640 px, `code-width-phone`, `code-width-tablet`) with "Your code" 1.25rem
  beside it, then Save as PNG and Save as SVG side by side and the status line under them, then
  the shelf. On a 390 by 844 phone the field, the code and both saves are on the first screen and
  the shelf starts above the fold. From 1024 px, two equal columns, as on WhatsApp click-to-chat:
  the first part and the shelf on the left, the code at 16rem (`code-width`) with 2rem to "Your
  code", its saves and the status line on the right.
- **Resize and convert images:** below 1024 px, in the 36rem column, the settings 1.25rem apart
  (the size to fit, "Save as", the details box and its line, "More control"), then a hairline, then
  "Your images" with "Add images" beside it, the rows, the pink "Save all" full width, and the
  status line. From 1024 px, two equal columns as on WhatsApp click-to-chat: the settings on the
  left, 4rem clear of a vertical hairline, the images on the right, 4rem in from it. Every row is at
  least 7.25rem tall (7.75rem on touch screens), room for its Save, its Remove and one note, so a row
  keeps its height when its image is done or redone; the status line keeps 2.5rem.
- **Combine and shrink PDFs:** below 1024 px, in the 36rem column, the settings 1.25rem apart ("Make
  it under", "Save as", the details box and its line, "Password to open it"), then a hairline, then
  "Your pages" with "Add more" beside it, one muted line over the grid, the grid, the notes, the
  save bar and the status line. The grid is three sheets across on phones, four from 640 px and five
  from 1280 px, 0.75rem apart across and 1.25rem down. From 1024 px the settings take a 22rem column
  (`settings-width`) that stays in view (sticky, 1.5rem from the top), 3rem clear of a vertical
  hairline, and the pages take the rest, 3rem in from it: the pages need the width, the settings
  don't. Once the first files are read, the page scrolls "Your pages" to the top of the screen, once
  (smoothly unless motion is reduced), so a phone shows the pages and their controls rather than
  the settings. The status line under the bar keeps 2.5rem.
- **A friend's view:** someone opening a bill shared with them sees only the split, with no steps
  and no bars, at every width.
- **Phones:** every control is at least 2.75rem tall on touch screens (`touch-target`), and
  2.25rem (`control-compact`) with a fine pointer. Split bill's bottom bar is fixed below 1024 px,
  padded for the home indicator; the body keeps 6.5rem under the page for it (`bar-clearance`), so
  it never sits over the last of the page, and the page scrolls focused fields clear of it
  (`scroll-padding-bottom: 6rem`).
- **Breakpoints:** Tailwind's defaults, 640, 768, 1024 and 1280 px, plus `pointer-coarse` for touch
  sizing.

**The Equal Fields Rule.** The index is every tool as a field of the same size, square-edged,
divided by hairlines and told apart by tone, which goes to positions, never to tools. A field holds
its tool's symbol, name, what it does, what leaves it and its start, and nothing else. No cards
inside or around them, no hero over them, no column of boxes, and no tool as a smaller field, a
row or a card.

**The Kept Space Rule.** What the browser remembers arrives into a space already kept for it, so
nothing moves under a finger when it appears. On the index, Split bill's field keeps three
lines for its line, where a bill in progress replaces it, and 3.5rem under what leaves it for a
bill shared from this device, so its row doesn't grow when either arrives after the page loads. The same holds inside
a tool: the code's empty sheet keeps its place, the line under a number and the note under "Link or
text" keep two lines (`note-slot`), Save as PNG and Save as SVG are there before there's a code,
the status line under them keeps two lines, and "Copy link" keeps its width when it says "Copied".
On Resize and convert images, the details box's line is one line either way, a row's Save is there
from its first frame, every row keeps room for one note, and the status line is kept before
anything is saved. On Combine and shrink PDFs, the details line and the line over the grid are one
line either way, the save bar's second line is kept when it says nothing, and "Was …" and "Over
…" take the same place.

**The Slab Rule, for tools.** A tool page has no slab at either end: it opens with the tool's
title, its symbol and its name, and never closes with a panel. On a phone, the tool comes before
the frame.

**The One Job Rule.** Below 1024px Split bill shows one step at a time, and the steps are free: any
tab, in any order. Whatever a control sends focus to brings its own step on screen first
(`focusAfter`), so "Show it" from the split lands on the item in step 2. A step is a view, not a
gate: nothing is removed from the page, and nothing is checked before moving on.

**The First Screen Rule.** On a phone, the first field of a tool is visible without scrolling, and
on the index the first row of fields with their starts is, at every width. If a new element
would push any of them down, it belongs lower on the page.

**The Answer In Reach Rule.** Wherever a tool is being filled in, its answer is one glance or one
tap away: the step bar and the bottom bar's total below 1024 px, the split's own column above; on
WhatsApp click-to-chat, the line reading the number back under its field, and the answer right
under the fields, nothing floating over it; on Combine and shrink PDFs, the size and Save held at
the bottom of the pages column while the pages scroll. Someone opening a shared
result lands on it, not on the form that made it.

## Elevation & Depth

Surfaces are flat. Depth comes from tonal steps (page, then the floating list and the update
notice a step up, then raised inside the error page's panel) and from borders. The index has no
depth at all: its fields are flat and laid edge to edge, told apart by tone, their hairlines drawn
as 1 px shadows with no blur, which read as lines, not depth. WhatsApp
click-to-chat and QR code have none: their fields and answers lie on the page, divided by a
hairline, and QR code's sheet is flat with a hairline edge. Split bill has almost none: its parts
lie on the page between hairlines, and its bottom bar is told apart by tone alone (graphite, or
graphite surface on a dark page), with no line and no shadow over the page. "All tools" sits over
the page with no shadow either: the backdrop fades what's behind it into the page's own color (85%),
and from 640 px its panel steps up to the surface with a hairline edge. Combine and shrink PDFs'
sheets lie flat with a hairline edge, and its save bar is the page's own color with a hairline on
top. Two things cast a shadow, because they genuinely sit above the content: the floating list of
the searchable select, and a page of the PDF tool while it is lifted to be moved. There are no
glows, in either theme.

### Shadow Vocabulary

- **Floating list** (`box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`):
  the open option list of `SearchableSelect`, and anything else that floats over the page.
- **Lifted page** (`box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)`):
  a page of Combine and shrink PDFs while it is lifted to be moved, with its tilt. It goes when
  the page is put down. Nothing else.

### Named Rules

**The Only Floating Things Cast Shadows Rule.** The index's fields (beyond their 1 px hairlines), buttons, chips, the "All tools"
panel, the error page's panel, the code's sheet, a page's sheet at rest, the bottom bar and the
save bar never get a drop shadow. A control responds by filling
with the next tonal step, a header link by its underline, and an arrow by moving 4 px on.

## Shapes

Soft and rounded, with the radius growing with the size of the object, on the same scale as
itrium.id. Buttons, chips and the info button are pills (`full`). Fields, notes and
floating lists get 0.5rem (`sm`), and so do the undo line and the inset under an opened share;
options inside a list a little less (0.375rem). Inset lists, receipt lines and the receipt photo
get 0.75rem (`md`). The update notice and the "All tools" panel from 640 px get 1rem (`lg`). QR
code's sheet has square corners (`none`), as a printed sheet does. The error page's panel gets
1.5rem (`xl`). The focus outline is 2 px at 4 px radius (`focus`), 3 px
away from the element. Headings and items that the page itself moves focus to (`tabindex="-1"`)
show none: focus still moves and is announced, but a ring there read as a stray selection box. Edges
are 1 px hairlines, notes included.

The index's fields are the one exception to rounding: square edges (`none`), meeting on straight
1 px hairlines that each field draws on its right and below, with no border, rim or rule beyond
them. The fields on the page's own tone are held by those hairlines alone. The detector runs with no ignores (`.impeccable/config.json`).

Each tool has one symbol, drawn as a 4-unit stroke on a 40-unit square in the text color: a circle
with its left half filled for Split bill, a speech mark for WhatsApp click-to-chat, and a code's
three corner squares (2-unit corners) with a filled module for QR code, and a picture's frame
(3-unit corners), hills and a filled sun for Resize and convert images, and two sheets with a
folded corner each, one over the other, two lines on the front one, for Combine and shrink PDFs,
a die (7-unit corners) showing three filled pips for Pick at random, and a padlock (3-unit
corners) with a filled keyhole for Make a password (`src/lib/ToolSymbol.svelte`).
1.25rem in the header and in a row of tools, 1.75rem in a field on phones and 2.25rem from 640 px
(`symbol-field-phone`, `symbol-field`), and 1.75rem over a tool's title on phones, 2rem from 640 px
(`symbol-title-phone`, `symbol-title`). It repeats the tool's name, so it's hidden from screen
readers.

Flint's mark is the knapped stone, a filled pastel-pink polygon with two ripples cut into it in
graphite, with no tile behind it (`src/lib/flint-mark-compact.svg`, 2.25rem tall in the header,
`mark`). One file serves both themes: pink and graphite read on paper and on graphite alike.

"All tools" carries the one drawn icon in the header: a magnifier, a 2-unit round-capped stroke on
a 20-unit square, 1rem, in the current color, before its words.

Split bill is drawn with lines, not boxes: 1 px `--border` hairlines between its parts and between
its items, a hairline on top of "How it adds up", and the step bar's hairline with the current
step's 3 px underline sitting on it. An item that "Show it" points to takes a 2 px deep-rose
outline, 4 px out, for three seconds.

WhatsApp click-to-chat and QR code are drawn with lines too: a 1 px `--border` hairline between
the fields and the answer below 1024 px, turning into a vertical one between the two columns from
1024 px. Lists of tools and QR code's shelf are rows between hairlines, never boxes. Nothing at
rest is dashed: the one dash on the site is the PDF tool's places to put a lifted page, a 2 px
control-edge outline 2 px out, there only while a page is lifted.

Combine and shrink PDFs' pages are sheets in their own shape: A4 upright (210 by 297), A4 on its
side, or square, by the page's proportions, with square corners and a 1 px `--border` edge, set in
an upright A4 cell so every row lines up. The page's number sits on the sheet, bottom left, in a
pill. Under each sheet, two round outlined controls, Turn and Remove (2.25rem, 2.75rem on touch
screens), each with a drawn icon: a turning arrow and a cross, 2-unit round-capped strokes on a
20-unit square, 1rem, in the current color.

The arrow is drawn, not typed: one SVG, the same as itrium.id's `Arrow.svelte`, with a 2-unit
round-capped stroke in the current color, sized to the text beside it. A selected chip carries a
check mark, so selection never rests on color alone.

**The Square Field Rule.** The index's fields have square edges and meet on straight 1 px
hairlines. No arcs, rails, rims, dashes or blurred shadows on the index.

## Components

### Buttons

Pressable pills, soft and sure-footed. There are three kinds, and pink is the main action.

- **Shape:** fully rounded (`full`), 0.75rem by 1.5rem of padding, label and icon centered with a
  0.5rem gap.
- **Primary:** pastel pink with graphite text, semibold, and a 1 px `--accent-edge` border: deep
  rose in light mode, where pastel pink alone is 1.5:1 on paper and the pill had no shape, and the
  fill itself in dark mode, where it doesn't show. One per view in a tool: "Scan or paste a
  receipt" on an empty bill, "Read the receipt", "Add to the bill", "Next" in Split bill's bottom
  bar once the step's work has started and no receipt is being read, "Copy a link to this bill",
  "Open in WhatsApp" (messaging a number is the job most people come for; "Copy link" beside it is
  secondary), "Save as PNG" on QR code ("Save as SVG" beside it is secondary), and "Save all 3"
  (or "Save it") on Resize and convert images, and "Save" (or "Save all 4", "Save it" for each page
  on its own) in Combine and shrink PDFs' save bar, at 1rem with 0.875rem by 1.75rem of padding.
- **A pair of answer actions:** on WhatsApp click-to-chat and QR code the primary and the secondary
  sit side by side, each growing to share the row, at 1rem text with 0.875rem of padding above and
  below and 1rem at the sides, neither ever breaking onto two lines (on the narrowest phones the
  second moves under the first).
- **Start:** on the index, not a button. Each field's start ("Split a bill", or "Continue your
  bill") is a bold rose-text action line with the drawn arrow, 0.875rem on phones and 1.125rem from
  640 px (`start`), at the bottom of the field. Its link is stretched over the whole field, so the
  field takes a press anywhere, and its 2 px focus outline is drawn round the whole field, 4 px
  inside its edge. Its color follows the field's ground: pink in the first field on a light page.
- **Secondary:** transparent, with a 1 px control-edge border and medium weight. Every other
  action beside the primary. On the page itself ("Read the source") it fills with the elevated
  step on hover.
- **Small:** the secondary's look at 2.25rem tall with 1rem of padding (2.75rem on touch screens).
  For actions inside a part, "Next" before a step's work has started, "Add a message" on WhatsApp
  click-to-chat, "All tools" in the header (with its magnifier) and "Close" in its dialog, and the
  update notice.
- **Hover:** the primary fades to 85% opacity; on the index a field underlines its name and nudges
  its start's arrow. Secondary and small fill with the page
  color on a surface; on the page itself (`secondaryButtonOnPage`, `smallButtonOnPage`) they fill
  with paper elevated, or graphite surface in dark mode.
- **Disabled:** a not-allowed cursor, with a line beside it saying why (`SPLIT_BILL.missing`).
  Small buttons keep their edge and turn their words muted, which stays above 4.5:1, including
  "Add person" and "Add item" while they're unavailable (`aria-disabled`); fading them to 50% took
  the words down to 3:1. The primary and secondary still fade to 50%. A button that has to stay
  reachable before it can act is `aria-disabled`, not disabled, and a press says why in the status
  line under it: QR code's two saves before there's a code ("There's no code to save yet: type what
  it should open first."), gone as soon as there is one.
- **Focus:** a 2 px outline 3 px away, pastel pink on graphite and graphite on light backgrounds,
  by the ground the button sits on (so in the index's first field, the inverse of the page's, and
  in the bottom bar, pink).
- **Text actions:** small actions that aren't the point, such as "Everyone", "Nobody", "Remove"
  and "Remove the message", are muted, underlined 4 px below the text, and turn to the text color
  on hover. A fix offered inside a line of text under a field ("Add https://") is in the text color
  at medium weight, since it is the next thing to do. They keep the touch target height.

### Tag chips (signature)

The people on a bill, tapped to say who had what.

- **Unselected:** a transparent pill with a control-edge border and 0.875rem text, at least 2.25rem
  tall (2.75rem on touch screens), with 0.875rem of side padding. Hover fills with the surface
  color.
- **Selected:** pastel pink fill, graphite text, medium weight, a deep-rose edge on light
  backgrounds, and a leading check mark. `aria-pressed` carries the state.
- **Counting:** when people had different numbers of an item, a counted chip looks like a
  selected one (pink, with the check mark) and holds round buttons with a drawn minus and plus
  (2rem, or 2.75rem on touch screens) around a tabular count.
- **Everyone:** an underlined text button on the line of the question, "Who had this?", at its
  right end, never in the row of names: at six people it took a row of its own under them on
  most items.

### Fields

- **Style:** a 1 px control-edge border, 0.5rem radius (`sm`), filled with the page color: on
  the page itself, in every tool, shaped by its edge alone. 0.625rem by 0.75rem of padding, and 0.875rem text that
  rises to 1rem on touch screens.
- **Label:** above, medium weight, 0.375rem away.
- **Feedback:** what we read or why we can't goes under the field, muted, as it's typed
  (`SPLIT_BILL.amounts`). Problems are said in words, never only in red.
- **Beside a field:** a button next to a field is as tall as it, 42 px (46 px on touch screens).
- **Never a native `<select>`:** use `SearchableSelect` or radio buttons.

### Searchable select

A field that opens a floating list: 0.5rem radius, control-edge border, the surface color, 0.25rem
inset, and the floating-list shadow. The active option, where keyboard focus is in the list, fills pink like any focus; hovering one
fills it with the page color. It's capped at
16rem tall and scrolls. What's typed matches anywhere in a choice, and choices with a word starting
with it come first: "mal" lists Malaysia before Guatemala (`src/lib/search.ts`). A
word that is exactly what's typed comes before both, and countries are found by the other names
they go by too, never shown: "uk", "usa", "uae", or their names in Indonesian ("Jepang"). Those
count only from a word's start: letters inside a name nobody can see would bring a choice with
nothing to say why ("uk" in "Luksemburg").

### Cards

No page has a card. The index's fields, Split bill's parts, and every other tool's
settings and answers lie on the page.

- **WhatsApp click-to-chat and QR code:** no card. The fields, a hairline, then the answer, as
  Split bill's parts are; from 1024 px a vertical hairline between them instead.
- **Split bill's parts:** no card. Each part is a stretch of the page under a part heading, 2rem
  above and below the hairline that divides it from the next (2.5rem from 1024 px). Items are rows
  between hairlines, 1rem above and below each, not boxes.
- **Inset lists and receipt lines:** the boxes that remain, because they are lists to check line by
  line: the receipt review's lines and the adjustments list. Page color with a 1 px `--border`
  edge, 0.75rem radius (`md`), divided by hairlines. A receipt line we couldn't check takes a pink
  edge and a "Check this" mark with an icon, not just the color.

### Equal fields (signature, the index)

Every tool as a field of the same size, laid edge to edge with hairlines between: two to a row on
a phone, three from 1024 px, in the 72rem column (`src/routes/+page.svelte`, reading the registry
in `src/lib/tools.ts`). Flint's name, its line and the search come above, the facts below. It
replaced "Featured, then the rest", which led with three tools as full-width fields and listed the
others A to Z under them: with six tools, three of them were always second.

- **The order:** A to Z on a first visit. Once tools have been opened on this device, up to three
  lead, most recent first, under "Opened lately", and the rest follow under "A to Z"; the
  headings show only then. The page is prerendered, so `static/theme.js` reads the recent ids
  (`flint-recent-tools`, already kept for "All tools") before the page is drawn and marks the
  root (`data-recent1` to `3`); rules on `.tool-field` in `app.css` move those fields to the front
  with CSS `order`, so nothing jumps after loading. CSS `order` moves only what's seen, so once
  the page runs it reads the list itself and puts those fields first in its own order too, which
  keyboard and screen reader follow; `markRecent` keeps the marks current, including after another
  tab opened a tool. With one tool opened, the second tone goes to the first of the rest. A new tool needs its id in both files: `src/index.test.ts`
  checks them against the registry.
- **The tones, by position:** the first field is the inverse of the page, the second a step off
  it, the rest on the page itself: on a first visit the first two A to Z, after that the two
  opened last. The inverse colors live on the root by theme (`--inverse-*`, `--step-bg`), so the
  rules need no theme conditions of their own. A tone belongs to the position, not the tool.
- **Contents, top to bottom:** the tool's own symbol (never a placeholder square, which reads as
  a checkbox); its name, extra-bold, underlined while the field is hovered; what it does, or the
  bill in progress; "What leaves it" and the fact; for Split bill, a bill shared from this device
  with its own action line; then the start ("Split a bill") in rose with the drawn arrow, its
  link stretched over the whole field so the field takes the press anywhere. No pink buttons:
  seven would give pink seven meanings on one screen.
- **Hairlines:** each field draws its right and bottom line as a 1px shadow into a 1px gap, and
  the grid clips what passes its edges, so a row that isn't full leaves page, not a gray block.
- **The search:** one field, "Find a tool, or what you need done", the same search as "All
  tools", with its answers under it as it's typed: rows between hairlines, each the tool's
  symbol, its name and what it does; "No tool for "…" yet." when nothing answers; Enter opens the
  best one. Nothing pink.
- **Under the fields:** "Nothing else leaves" and its three facts.
- **Motion:** none of its own. The start's arrow nudges on hover.

**The Pinned Fact Rule.** What leaves a tool is said in that tool's field, above its start, before
anyone presses it. What never leaves is said once, under
the fields. Never collect them into a legend or a list apart from the tools they concern.

**The Peer Rule.** The fields are equal: the same size, type and rhythm, and the same start. No
tool is a hero over the others; the leading tones go to positions, so the fields read apart, not
to rank a tool.

### All tools (signature, the header)

One small button on every page's header, "All tools" with a drawn magnifier, that opens every tool
in a native `<dialog>` (`src/lib/ToolsMenu.svelte`): full screen on a phone, a 32rem panel from
640 px with a hairline edge and 1rem corners, over a dimmed page, in the page's own colors. Its
heading, "All tools" in part-heading type, shares the top row with a small "Close"; a press on the
backdrop or Escape closes it too, and so does going to a tool.

- **Search:** the same field and the same answers as the index's search, focused on opening with
  a fine pointer; on a touch screen focus waits on the heading, so the keyboard doesn't cover the
  list.
- **Opened lately:** the last three tools opened on this device, newest first, without the one
  that's open: recency, not frequency, so the list never reshuffles under a thumb. Only the ids are
  kept, in this browser (`flint-recent-tools`), and nothing when storage is blocked. Hidden while
  something is typed.
- **A to Z:** every tool, as on the index: a plain list between hairlines while each letter holds
  one tool, and under its initial once a letter holds two (`needsLetters`), the letter in
  extra-bold 1.25rem in a narrow column on the left, each group under a hairline. The tool you're on is underlined, 2 px
  (`aria-current="page"`).
- **Rows:** at least 3rem tall (`row`): the symbol, the name in semibold, what it does under it in
  muted small text. The name underlines on hover.
- **Keyboard:** "/" opens it from any page unless a field is being typed in (`aria-keyshortcuts`),
  and a muted line under the search says so, shown only with a fine pointer ("Press / on any page
  to open this list.").

### Notes

An aside for what someone should know right now: an unchecked receipt, a total that doesn't
match, what's in nobody's share. Page color, 0.5rem radius, 0.75rem of padding, and a 1 px pink
edge all round (deep rose on light backgrounds), the same edge an unsure receipt line takes; on the
page itself the edge is what makes it a box, and it stays one because it asks for attention. An explanation opened from a
toggletip uses the same form with a gray hairline.

**The Whole Edge Rule.** A note is marked by its whole edge, never by a thick bar down one side.

### Toggletip

A round ⓘ button (2rem, 2.75rem on touch screens) beside the setting it explains. Pressed, it
opens the explanation as a gray-barred note on the next line, never as a floating bubble.

### Chat result (WhatsApp click-to-chat)

No card: the fields, then under a plain line the answer, as Split bill's parts are. The form asks
for the country and the number, then offers "Add a message", a small button, since most people
don't send one. Pressed, it gives way to the message field and moves focus into it, and the field
stays once it has words in it, until "Remove the message" takes it and its words back out. The
message comes before the answer because it goes into the link: typed after it, it changed a link
out of sight.

The number is read back in one muted line right under its field ("= +62 811-2345-678, Indonesia"),
written the way numbers are where they're from for the countries people most often message
(Japan's "90-1234-5678", the United Kingdom's "7700-900123"), like an amount in Split bill. It sits
in a slot two lines tall that the hint and any problem share, so nothing under it moves: on a phone
the keyboard covers the answer while the number is typed, and this is the line to check it against.
Before anything's typed, the slot holds the hint. A number too short or too long for its country
is a problem in words, never a link. The problem
starts with the drawn warning sign, and the field takes the deep-rose edge, as a Split bill line to
check does. A number with its country code typed twice gets a button under the problem, "Use +62
812-3456-7890", when the number with the code once works. "Too short" and "add the area code" wait
until the typing stops: every number is too short halfway through it.

The answer, under the hairline (beside a vertical one from 1024 px): "Your link" in part-heading
type. Under the heading, anything decided on the person's behalf, each with the drawn warning sign
in medium weight (letters left out, an extension WhatsApp can't dial, a number at the short end for
its country); then one muted line, "Opens a chat with this number."; then, under it, a rose-text
action line with the drawn arrow, "Make a QR code for this number", at touch-target height. It
opens QR code with the chat link, without the message, already in its field: the link travels after
the `#`, which never reaches a server, and a printed code is for everyone who scans it, not the one
customer a message was typed for. Before there is a number, the heading has one muted line saying
the link appears there. This page draws no code of its own.

Then "Open in WhatsApp" (pink) and "Copy link" side by side, a pair of answer actions. Copy says
"Copied" for three seconds where the press was, and keeps its width while it does: both words share
one cell. Under the actions, one status line says what a press did, where nothing below it can be
pushed away: "Link copied.", or that copying failed. The link itself is never shown as raw text,
except when copying fails: then the status line reads "We couldn't copy it. Here's the link to
select and copy yourself:" and a read-only field under it holds the link, selected when focused.

### Your code (signature, QR code)

The answer is the code itself, bare, beside "Your code" (`src/routes/qr-code/+page.svelte`, drawn
by `src/lib/qr.ts`, what goes in it decided by `src/lib/qr-code.ts`). The sheet is white with a 1 px
`--border` edge and square corners (`code-sheet`), 9.5rem wide on phones, 11rem from 640 px and
16rem from 1024 px, and the code's four-module margin is part of the drawing, as in the file:
graphite on white in both themes, because scanners read dark on light and that's what prints. No
words on it or under it: the code is named for screen readers by what it does ("QR code. Opens the
website itrium.id.").

- **Beside it:** "Your code" in part-heading type, then one muted line saying what scanning it
  does and "Scan it once before you print it."; before anything's typed, "Your code appears here
  as you type."; while what's typed has a problem, that it appears once the problem above is fixed.
- **Redrawn as typed:** the code redraws with each character, so the code on screen is always the
  one Save hands over. Text is encoded as UTF-8, and what's too long for one code is said at once,
  by about how many characters.
- **Empty:** the sheet keeps its size with a square in `--elevated` where the code will be, and in
  dark mode it waits in graphite surface (`code-sheet-empty-dark`) rather than as a white sheet with nothing
  on it.
- **Saves:** "Save as PNG" (pink) and "Save as SVG" side by side, a pair of answer actions. PNG is
  the bare code drawn on the device, at least 1024 pixels wide and never under 8 pixels a module; SVG is the bare code,
  sharp at any size. Both are there before there's a code, `aria-disabled` and faded, so nothing
  moves when the first character makes one; a press then says why in the status line.
- **Status line:** under the saves, two lines kept (`note-slot`), saying the file's name after a
  save ("Look for qr-code-itrium.id.png in your downloads."), since a download can land with nothing on
  screen saying so, for as long as the code is still the one saved.

### Link or text, and its note slot (QR code)

The main job, first and alone: "Link or text", a two-line text area (`https://` as its
placeholder) that grows as it's dragged. Under it, one slot two lines tall (`note-slot`) for
whichever line has something to say, so the code under it never moves: at rest the hint ("Phones
open a link in their browser, and show anything else as text."), muted; for a web address typed
without `https://`, that phones will show it as text, with "Add https://" beside it as a text
action; and what's too long, with the drawn warning sign in medium weight, while the field takes
the deep-rose edge. A link handed over from another tool after the `#` fills the field, and is
taken out of the address so a reload starts clean.

### Kind shelf (signature, QR code)

The other kinds, quiet under everything until one is picked: Wi-Fi network, Contact, Email, Phone
call. A small extra-bold heading ("Something other than a link", or "Something else" once another
kind is picked), then rows between hairlines, each at least 3rem tall (`row`): the kind's name in
semibold, underlined at rest (1 px, 4 px below, 2 px on hover), and what its code is for, muted, on
the right. Picking one puts its fields where the first part's are, under its name in part-heading
type, scrolls them into view and focuses the first; the shelf then offers "A link or text" back.
What was typed in each kind is kept while the page is open, so switching back loses nothing. Fields
with a problem (an email, a phone number) wait until the typing stops to say so, under the field,
with the warning sign and the deep-rose edge. A phone number (Phone call, and a contact's) is read
the way WhatsApp click-to-chat reads one: a country picked from the same searchable list
(Indonesia first), and under the number the line that says it back as the code will dial it
("= +62 812-3456-7890, Indonesia"), always in full with its country code, so a printed code dials
from anywhere. Its problems are said in WhatsApp click-to-chat's words. Nothing on the shelf is pink: it's an offer, not the
action.

### Step bar (signature, Split bill)

Three plain tabs under the tool's title, below 1024 px: "Who's here", "What you had", "Everyone's
share" (`SPLIT_BILL.steps`), in a list named "Steps". One row, never wrapping, spread across the
column, step-tab type (13px below 400 px). Each is a button at least 2.75rem tall with 0.25rem of
side padding; the current one is in the text color with a 3 px underline in the text color, sitting
on the row's 1 px `--border` line, and carries `aria-current="step"`; the others are muted and turn
to the text color on hover. No numbers, no pink, no check marks: the steps can be taken in any
order, so none is "done". A friend reading a shared bill has none. Hidden from 1024 px.

### Bottom bar (signature, Split bill)

The way on, fixed to the bottom of a phone's screen on steps 1 and 2, edge to edge, its contents in
line with the column: graphite on a light page, graphite surface on a dark one (The Graphite Bar
Rule), padded 0.75rem on top and for the home indicator below. On the left, the step's own count:
"4 people" on step 1; on step 2 the total in semibold and what isn't in anyone's share yet
(semibold when it isn't zero, muted when it is), and nothing while the bill is empty. While
something is in nobody's share, the two lines are one button, with the drawn arrow after the
amount: it goes to the first item that amount comes from. On the right, "Next", never wrapping:
the small outlined button until the step's own work has started (nobody added, nothing on the
bill), then the pink primary. Not on step 3, where the split is the answer, not for a friend
reading a shared bill, and not from 1024 px.

### The split (signature)

"Who paid?" comes first, a radio group above the rows, since it decides who hands what to whom
(not shown to a friend reading the bill). Then what each person hands over, largest: one row per
person, the name in medium weight
with a muted line under it ("To Budi", or what they ordered), and the amount in bold 1.5rem tabular
figures, right-aligned. Whoever paid hands nothing over, so their big number is what comes back to
them, labelled "comes back" beside it (on the same line, so choosing who paid never makes the row
taller), with "Paid the bill" in the muted line under their name. Every row keeps that muted line,
even empty, and every note in it is short, so choosing who paid never changes a row's height. What comes back to whoever paid is set apart from the debts: a plus, a size smaller and
muted ("+Rp 437.000").
Someone with nothing tagged gets "Nothing tagged yet" and a muted Rp 0, never "To Budi": the split
doesn't tell anyone to pay nothing. The "Not in anyone's share" note is gray until anything is
tagged, and pink once tagging has begun and something is still left out, and it names the items, up to three and then how many more, with one amount, their part of the
total with tax and service, adding who covers them once someone's paid ("Budi covers it for now.").
A friend reading the bill gets the items and the fact, with the warning sign and a gray edge, no
pink ("2× Kerupuk and Jus Alpukat (Rp 37.400) aren't in anyone's share: Budi covers them for
now."), and the copied text names them on a line under its own, as it does each person's. The
note, said once, carries "Show it", which brings step 2 on screen and gives the item it goes to a
2 px deep-rose outline for three seconds; the note is gray before anyone has started, since a state
isn't an error then. Under the rows, "Round shares up" (to two steps people actually hand over, Rp
500 and Rp 1.000 for rupiah), with a muted line saying what rounding added and who gets it back;
the two lines under it are kept even when empty, so picking a step never shifts what's below it.
The breakdown, "How it adds up" (subtotal, charges, total), comes last, a plain list under a
hairline: it's how the answer was reached, not the answer. Each row with something
tagged opens, tapping anywhere on it, to what's in that share, in an inset: the items with the
person's part of each ("Es Teh, ½", "Jus, 3 of 4") and what they come to, then "Charges and
adjustments" and, when rounding added to it, "Rounded up", adding up to the big number. For whoever paid, the row shows the subtraction: "Rounding from the others" as a minus, "Not in
anyone's share, on Budi for now" while something is untagged, and "Budi pays in the end", with a muted line under it
that joins it to the row's "comes back" ("That's the Rp 427.900 Budi paid, less the Rp 300.000 that
comes back."). The drawn arrow follows the name, turning down when open; an indent before the
name would take the width the muted line under it needs. A shared link opens
with the split's heading focused, scrolled to on a phone.

### A bill shared with you

Someone who opens a shared bill that wasn't shared from their own device sees the split on its own,
centered, with no step bar and no bottom bar. The introduction under the tool's title says what this bill is instead of how to make one ("A bill shared with you:
Rp 459.250 in all, paid by Budi."), in the text color at medium weight, not muted: for someone
who arrived from a link, it's the only context there is, and one line above the split says where to look ("Find your
name, and tap it to see what's in your share."). A small "Make changes", with a muted note that
changes stay on the device until the bill is shared again, waits under the split, so the friend's own
row is on a phone's first screen. Who paid and rounding show only as their result in the rows.
"Copy the link", which copies the link they opened, is secondary: reading their row and paying is
the friend's job, and there's no pink on the page. The note on what sharing keeps on our server is
left out, since a long link keeps nothing there. "Make changes" brings back the whole editor, on
step 2 below 1024 px, focused on "The bill". Whoever shared the bill gets the editor straight away,
as before.

### More on the receipt

"Charges and adjustments" shows the two rates, and ends with the currency, set once if at all. What only some receipts say (prices that include tax or
service, tax on service, discounts and rounding) waits behind a disclosure, "More on the receipt",
with the drawn arrow turning down when open. It opens itself when a scan, a link or a choice puts
any of it on the bill, and only then: tax on service counts only when there's service and it isn't
the currency's usual way.

### Undo line

After removing a person or an item, or clearing who had an item with "Nobody" ("Cleared who had
Nasi Goreng."), one line says so, "Removed Citra.", with an underlined "Undo" beside it at
touch-target height. For a person it ends the People part. For an item it's where the change was:
a removed item leaves the line in its place, at least 2.75rem tall, rounded 0.5rem on the elevated
gray (graphite surface on a dark page), and "Nobody" puts it inside the item, since on a phone the
end of a long list is screens away; a region that's always there announces it. It stays until the
bill changes some other way. There's no countdown and no confirmation dialog: one tap took it, one
tap brings it back. From 1024 px the split repeats the line, with its Undo, under its heading,
since a removal changes it and it's in the other column; only the part's own line is a live
region, so it's announced once. Removing someone who had items alone says what's no longer in
anyone's share, as an amount: money leaving the split is the one thing that line must not hide.

### Where focus goes

A press that removes or replaces the control it was made on never leaves focus on nothing (which
drops a keyboard or a screen reader at the top of the page). Below 1024 px, wherever focus goes
first brings its step on screen (`focusAfter`), and a step bar tab or "Next" focuses the step's
first heading at the top of the page. Opening the scan form focuses its
first field, reading the receipt its review heading, adding it the People field when there's nobody
yet (scrolled to), or else the Items heading; removing focuses the Undo, and Undo the person or item brought back, each scrolled to the nearest
edge of the screen, clear of the bar at the bottom. "Copy a link to this bill" keeps focus while it
works (it's aria-disabled, not disabled, which would drop it) and says "Copied" for three seconds. "Yes, clear" takes the line it was in with it and goes back to step 1: focus goes to "People", and the
line at the top of the page says "Cleared.". Asking ("Clear everything", "Delete the shared copy") focuses
its "Yes, …", "Keep it" focuses the button that asked, and a deleted copy leaves focus on "Copy a
link to this bill". "Clear everything" itself sits apart from the share
buttons, under a hairline, as a quiet underlined button.

### Adding an item

An empty bill leads with "Scan or paste a receipt" as the pink primary, under a one-sentence
introduction; once there are items it steps back to secondary. With no items, the Items part is the form. Once there are items, they come first, and the form
waits under them behind "Add an item by hand": after a receipt is read, the items are what's next,
not an empty form above them. Items typed in by hand keep the form open under the list, with focus back in its Item field
for the next. With a quantity over one, the price asked for is for one, and the line under it says
what the line comes to ("= 4 × Rp 32.000 = Rp 128.000"), so a line total typed as "each" shows.

### Folded items

An item that's someone's folds to one line once the person moves on to another: its name, "·",
who had it in muted text (with counts when it was counted), "Everyone" when it's the whole table, and its price on the right with a muted pencil after it; a tap
opens it again, with focus on its first name, and screen readers hear "Change who had Nasi
Goreng". The item last touched stays open, so tagging a second person on it doesn't fold it under
the finger, and when items above fold or open, the one being worked on stays where it was on
screen (scrolled at once, not smoothly, with the browser's own anchoring off for the list). A bill
reopened from a draft starts with its tagged items folded.

### Links that can't open

A shared link cut off when it was pasted, or changed on the way, says so ("This link looks
incomplete…") with "Start a new bill", rather than opening an empty bill as if nothing were wrong. The page goes to the top
at once and focuses that line, so a link opened in a tab scrolled down doesn't show the bottom of an
empty bill and no reason. That line, and the ones for a bill
that's gone or a server out of reach, carry the warning sign in medium weight. A link that fails after
one that opened in the same tab clears the bill it showed, so the old one isn't left under the
error still headed as shared; someone's own bill stays.

### Size and format (Resize and convert images)

The settings of `src/routes/resize-and-convert-images/+page.svelte`, in the 36rem column, each a
field the system already has, plus one choice it borrows from the footer.

- **The size to fit:** "Make each image under", a field at most 10rem wide with tabular figures,
  and beside it KB or MB. The hint under it says what it's for and that empty keeps each image's
  size. 1 KB is 1,000 bytes, so what fits here fits a form counting either way.
- **Segmented pills:** KB or MB, and "Save as" (JPEG, WebP, PNG, Keep the format), are radio
  buttons drawn as the footer's theme choice: options in one pill-edged group with a control-edge
  border and 0.25rem inside it, each option 2.25rem tall (2.75rem on touch screens), 0.875rem
  across (0.625rem below 25rem, so four fit at 360 px). The chosen one is filled in the text color
  with the page's color for its words, semibold, so it shows by more than color. Never pink: pink
  stays for "Save all". The format group wraps, its corners easing to 1.5rem when it does. WebP is
  offered only where this browser's canvas really makes WebP.
- **Details:** a checkbox, "Keep location and camera details", unticked by default, and under it
  one muted line that swaps with it: what is left out, or that what's kept includes the location.
  Both are one line, so ticking it moves nothing.
- **More control:** a native `<details>`, "More control: width, height, quality", its summary
  underlined small text at medium weight, 2.25rem tall (2.75rem on touch). Inside, "Width at most"
  and "Height at most" side by side, then Quality: a slider in the text color with its percentage
  beside it, only without a size to fit; with one, a muted line says the quality is worked out for
  each image.

### Your images (Resize and convert images)

The images part, under a hairline below 1024 px and beside a vertical one from 1024 px: "Your
images" in part-heading type, with "Add images" ("Add more" once there are some), a small button
on the page holding the file input, beside it. With a fine pointer, images can be dropped anywhere
in the part, which takes the focus outline while one is dragged over it.

- **Empty:** one muted line saying what to add and that it stays on the device; with a fine
  pointer, "Or drop them here."
- **Rows:** a list between hairlines, each row at least 7.25rem tall (7.75rem on touch screens):
  the image as a 3.5rem tile with 0.375rem corners on paper elevated (an empty tile when the
  browser can't open the file, never a broken-image icon); the name in semibold, cut short with an
  ellipsis; "before → after · W × H" in muted tabular small text with the after in semibold in the
  text color; then the notes. On the right, Save (a small button 2rem tall, there from the first
  frame whenever there's more than one image, `aria-disabled` until its image is done) and Remove
  (a text action).
- **Notes:** shown only for a finished row, since a note about the old settings would mislead.
  Something to check (the smallest it would go, see-through parts turned white, a copy larger
  than the original, a file the browser can't open) is small text at medium weight with the drawn
  warning sign. That there were no details to keep is a plain muted line, without the sign: it is
  a fact, not a problem.
- **Working:** any change to a setting puts every row to "Working…" at once, in place of the
  after, and redoes them all; nothing else on the row moves.
- **Save all:** one pink primary button, full width, 1rem text, under the rows: "Save all 3",
  counting the images that didn't fail, or "Save it" for one. `aria-disabled` while any image is
  working. On a touch screen that can share files it opens the share sheet, where "Save Images"
  puts them in the phone's photos; elsewhere, one download each.
- **Status line:** small text under Save all, 2.5rem kept for it, a status region. It says where a
  save went ("Look for the 3 images in your downloads."), and on a touch screen that can share
  files, before the tap, that Save all opens the share sheet.
- **What it does to a file:** it fits a size by keeping the highest quality that fits at the
  largest scale, scaling down (to a quarter at most) only when the lowest quality doesn't fit; it
  never enlarges; an image kept in its format never grows past its own size; a saved file keeps
  its name's stem, numbered when two clash (`src/lib/images.ts`). Kept details are copied into the
  new file with the orientation reset, since the page draws photos upright (`src/lib/metadata.ts`).

### Settings (Combine and shrink PDFs)

The settings of `src/routes/combine-and-shrink-pdfs/+page.svelte`, each a field the system already
has, in the 36rem column below 1024 px and a 22rem column from it.

- **Make it under:** the images tool's size to fit: a number at most 10rem wide with KB or MB
  as segmented pills beside it, and a muted hint under it. With each page saved on its own it says
  "Make each page under".
- **Save as:** segmented pills, "One PDF" or "Each page on its own".
- **Details:** a checkbox, "Keep the files' details", unticked by default, with one muted line
  under it that swaps with it: what is left out, or that what's kept includes where photos were
  taken. One line either way.
- **Password to open it:** segmented pills, "None", "The one it had" (only once a locked PDF has
  been opened) and "A new one". A new one shows a password field at most 18rem wide under the
  pills; a muted line under them says what the choice means.

### Your pages (signature, Combine and shrink PDFs)

The pages part, under a hairline below 1024 px and beside a vertical one from 1024 px: "Your pages"
in part-heading type, with "Add more", a small button on the page holding the file input, beside it
once there are files. Files can be dropped anywhere in the part with a fine pointer; it takes the
focus outline while one is dragged over it.

- **Empty:** one muted line saying what to add and that it stays on the device ("Or drop them
  here." with a fine pointer), and one large "Add PDFs or photos", a secondary button on the page,
  full width, at 1rem.
- **The line over the grid:** muted, one line kept, saying how to move a page ("Press a page to
  move it."), "Reading…" while files are read, or, while a page is lifted, where to press next. A
  live region.
- **Sheets:** an ordered list, each page a white sheet in its own shape (see Shapes), its number on
  it, and its picture drawn from the file on the device. Turned, the whole sheet turns and its number
  turns back upright.
- **Turn and Remove:** under each sheet, the two round outlined controls (`page-control`), filling
  with the elevated step on hover (the surface in dark mode); named for screen readers with the
  page and the file it came from.
- **A locked or unreadable file:** said where its pages would be, under a hairline, with the drawn
  warning sign in medium weight: its name, a password field and a small "Open", and a muted line
  under them ("That password didn't open it." in medium weight). A file the browser can't open is
  one such line.
- **Notes:** under the grid, small text at medium weight with the drawn warning sign, as on Resize
  and convert images: which pages go in as pictures, photos made smaller, a damaged file.

The signature is moving a page with one hand. Pressing a sheet lifts it: it rises 0.375rem, tilts
3 degrees to the left and casts the lifted page's shadow. Every other sheet becomes a place to put
it, outlined in a dashed control edge, with "Put it at the end" as one more place after the last
and "Cancel", an underlined text action, under it. Pressing a place puts the page down before that
one; pressing the lifted page again puts it back. The pages glide to their new places (220 ms, none
under reduced motion), and the numbers follow. With a mouse a sheet can be dragged as well. A sheet
is a button with `aria-pressed`, and its name says what a press does.

### Save bar (Combine and shrink PDFs)

What will be saved, held at the bottom of the screen while the pages scroll: sticky at the bottom
of the pages column, the page's own color (`save-bar`) with a `--border` hairline on top, edge to
edge of the column on phones, padded 0.875rem on top and at least 1rem below (more for the home
indicator). Not graphite: unlike Split bill's bar it isn't fixed over the whole screen, and it
belongs to the pages it counts.

- **Left:** the count and the size in bold tabular figures ("10 pages · 787 KB", or "4 files"),
  "Working…" in place of the size while it's being made again; under it, one line kept, muted "Was
  3.1 MB." when it got smaller, or, when even the smallest it would go is over the size to fit, in
  the text color at medium weight, "Over 1 MB: the smallest it would go is 1.9 MB." A live region.
- **Right:** the one pink Save, `aria-disabled` while it's working, while a new password hasn't
  been typed, or with nothing to save.
- **Status line:** under the bar, small text, 2.5rem kept, a status region: where the file went
  ("Look for … in your downloads."), or on a touch screen that can share files, before the tap,
  that Save opens the share sheet.

**The One Pink Save Rule.** On Resize and convert images the only pink is "Save all"; on Combine and
shrink PDFs it is Save. The size's unit, the format, a row's Save, "Add images", "Add more", the
pages' sheets and numbers, Turn and Remove and the places to put a lifted page are graphite,
white or outlined, however much they're used.

### The stage (signature, Pick at random)

Pick at random (`src/routes/pick-at-random/+page.svelte`; draws in `src/lib/random.ts`, lists in
`src/lib/lists.ts`) leads with the stage, where what's drawn lands, and puts the controls under it;
from 1024 px the stage is the wider column, with the vertical hairline between. The stage is
full-bleed between hairlines on phones, no card. Waiting, it holds one muted line in display
weight ("Who will it be?"). A single name flickers through the list in muted type, slowing down,
then lands in the text color as large as it fits (five sizes by its longest word), settling from a
touch larger while three rings spread from it and fade: the ripple in Flint's mark, drawn in
`--accent-edge` (deep rose on light, pink on dark) and only while they move. Several names, an
order and groups are dealt in one at a time; groups in columns under "Group 1" headings, with
"Show them all" to skip ahead. With reduced motion everything lands at once with no rings; a screen
reader hears only the result, from one polite live region. Full screen puts the stage over the
page with the pink button and Done under it.

- **Controls:** "12 names in [list]" with Edit; the ways (One, Several, Order, Groups) as a
  segmented pill, chosen in graphite; "Leave out who's been picked" with the count and Start over;
  the one pink button; Full screen and Picked so far as outlined buttons. More chances wait behind a
  small button, as WhatsApp's message does. Numbers, dice and a coin sit on the kind shelf.
- **Your lists:** opened from the list's name: a name field, the lists as ruled rows, New list,
  Forget this list, and Share this list (the list after the #).
- **What's kept:** the sentence saying what's kept, where, and how to forget it, with Forget all
  lists under it, is always on the page under the fairness line, never folded away. It's a
  condition of the storage: it stays.
- **Full screen** makes everything outside the stage inert, so Tab can't reach what it covers;
  the live region sits inside the stage so results are still heard.

### Character cells (signature, Make a password)

Make a password (`src/routes/make-a-password/+page.svelte`; rules in `src/lib/passwords.ts`, words
in `src/lib/words/`) shows what it made first, then Copy, then how it's made, then the other
kinds; from 1024 px the options sit in their own column beside it, with the vertical hairline
between. Its layout was chosen in impeccable's round (seed:5afbce83b6af959b) over length as the
main control and the picker's stage.

- **The cells:** a password or a PIN is spelled out a character to a square-edged cell (1.9 by
  2.6rem on phones, larger from 640 and 1024 px), bold, between 1px `--border` edges, wrapping
  as it needs. Numbers are underlined in a 3px text-color bar, symbols shaded in the elevated
  gray, so they differ by more than shape; a muted key under the cells says which is which. A
  screen reader gets the whole password as text instead of the cells. A passphrase and a UUID
  are words, shown as bold text instead.
- **Made only on the device:** nothing is made while the site is built (every visitor would get
  the same one): the prerendered page shows empty cells, as many as there'll be, and the page
  fills them once it runs, so nothing moves. Every option change makes a new one, and so does
  "Make another". Nothing keeps it.
- **Strength:** one semibold line, a word and the bits ("Very strong: about 122 bits."): weak
  under 40, fair to 60, good to 80, strong to 110, very strong above. A PIN adds a muted line
  that it's only as safe as the lockout; a UUID, that it's version 4.
- **Actions:** Copy (pink, the page's one primary action) and Make another side by side, with a
  status line under them kept a line tall. A screen reader hears that a new one was made, never
  what it is.
- **Options:** for a password, Length as a range (8 to 64, the count beside its label), then
  Capital letters, Numbers, Symbols and Leave out look-alikes, all checked by default; for a
  passphrase, the word list (English or Bahasa Indonesia) as segmented pills, Words as a
  stepper (4 to 10, 6 by default), what goes between words (Dash, Dot, Space), Capital letters
  and A number; for a PIN, its length as a stepper (4 to 12). The word list's credit and license
  sit under the passphrase options, linked. The kind shelf is QR code's.

### Tool title and panel

A tool page's title (`src/lib/ToolTitle.svelte`, used by every tool) says the tool as its field
on the index does: its symbol in the text color, then its name in tool-title type 0.75rem under it,
then the introduction 0.75rem under that, at most 36rem wide, muted, or in the text color at
medium weight in a friend's view of a shared bill. Its padding sits inside the tool's width, so the
title lines up with the header and the content: 42rem for Split bill and 36rem for WhatsApp
click-to-chat, QR code, Resize and convert images, Combine and shrink PDFs, Pick at random and
Make a password on phones and tablets, and 72rem for all seven from 1024 px, where each
tool's answer has its own column. No band, no fill and nothing above
the symbol. It replaced the place mark, the Device Map's dot beside a smaller bold name.

The `.band` panel remains only on the error page, a step off the page in either theme: graphite
surface in dark mode (what steps up inside it is graphite raised, divided by graphite raised
border), paper elevated in light mode, both taken from the palette at the root (`--band-bg`,
`--band-raised`), since a band can't read `--surface` while redefining it. Rounded 1.5rem, 72rem
wide and inset from the viewport. It holds the heading in display type and a ruled list of where to
go instead, each row with the arrow.

### Navigation

The header is the same plain row on every page, in the 72rem column: Flint's mark and name on the
left; on the right, the tools opened lately on this device from 1024 px and "All tools" at every
width, so a person can go back to a tool they use in one press, or to any other in a press and a
word. No tool is linked for everyone: on a first visit the right holds "All tools" alone. As on
the index, `static/theme.js` marks the root before the page is drawn, the rules on `.header-tool`
in `app.css` show those links in order, and once the page runs only those are in the list, in
that order (`src/lib/recent.svelte.ts` keeps the list for the header, the index and "All tools").

- **Mark:** the knapped stone, filled pink with its ripples cut in graphite, and no tile: one file
  for either theme (the compact one, 2.25rem tall, its ripples heavier). Beside it "Flint", bold
  at 1.25rem, 0.625rem away, at every width, underlined on the index (2 px, 6 px below,
  `aria-current="page"`). Mark and name are one link home.
- **Tool links:** from 1024 px, each of those tools' symbol (1.25rem) and its short name ("Split
  bill", "WhatsApp", "Combine PDFs") in nav type, 0.5rem apart, at least 2.75rem tall, 2rem between
  them, in the list named "Tools". The page you're on is underlined (2 px, 6 px below the text,
  `aria-current="page"`); the others underline on hover. Below 1024 px they are left to "All
  tools".
- **All tools:** the small button, with its magnifier, last in the row; it opens the dialog (see
  All tools above). It never becomes pink.
- **Footer:** muted small text, in the same 72rem column. On the left, Itrium's lockup, leading to
  itrium.id and named "Flint is made by Itrium", in the version for the theme in use; the year; the
  no-tracking promise (except on the index, where the facts under the fields say it; only Split
  bill's mentions sharing a bill, the one thing that reaches us); and the theme choice. On the
  right, "About Itrium" (here rather than in the header, which holds the tools), the email address,
  GitHub, and the site's source (left out on the index, where "Read the source" is right above). The
  theme choice is one control: three options in a pill-edged group, the chosen one filled in the
  text color, so the choice shows by more than color. The footer's links stay small text but are
  2.75rem tall on touch screens.
- **Skip link:** pink, off screen, dropping in from the top on focus.

### Update notice

When a new version of Flint is installed and waiting, one line offers it: "A new version of Flint
is ready.", with a small outlined "Update" button (the small button). It sits over the header at
the top of the page, at most 28rem wide and 0.75rem in from the edges, so nothing on the page
moves when it appears, and it scrolls away with the header, so it never covers a field being
filled in. The surface color, a 1 px control-edge border, 1rem corners (`lg`), control-size text,
and no shadow: it is part of the top of the page, not floating over the work. Its button is
outlined, because pink stays for the page's own main action. Beside it, a muted text button,
"Later", puts the offer away until Flint is next opened, kept in memory only: on a phone the notice
covers the header's mark and tool links, and Later is the way past it. It's a status region, so
it's announced once.

## Do's and Don'ts

### Do:

- **Do** take tokens, radii, button shapes, the arrow and type roles from itrium.id's DESIGN.md
  before inventing anything. A difference between the two sites needs a reason a tool has and a
  page doesn't.
- **Do** add a new tool to the registry (`src/lib/tools.ts`) once: its name, short name, line, what
  leaves it, its start and its search words. The index's fields, the header and "All tools"
  all read from there. Its id also goes in `static/theme.js` and the `.tool-field` rules in
  `src/app.css`, which `src/index.test.ts` checks against the registry.
- **Do** keep the index's first field the inverse of the page in both themes, with every color
  inside it from the other theme (`--inverse-*`), the second a tonal step off the page
  (`--step-bg`) and the rest the page; give the tones to positions, never to tools; and check each
  pairing when one is added.
- **Do** keep every field on the index the same size, type and rhythm, its start at the bottom, and
  the tools' names a step above Flint's from 1024 px (see the Tools Lead Rule).
- **Do** give every tool one symbol and use it wherever the tool is named in the frame: the header,
  a row in a list of tools, its field and its title.
- **Do** keep a tool's first field on the first phone screen, and the index's first row of fields
  with their starts on the first screen on a phone and at 1024 by 768, 1280 by 800 and 1440 by 900.
- **Do** list tools as rows between hairlines (symbol, name, what it does), the same in the
  index's search and "All tools"; and keep "Opened lately" by recency, ids only, on
  the device.
- **Do** keep a slot for what may appear (a note under a field, a status line under saves, a button
  that can't act yet) before it appears, so nothing moves under a finger.
- **Do** give every field, button and chip a `--control-border` edge and a touch target at least
  2.75rem tall on touch screens.
- **Do** show every state in two ways: a check mark with the pink fill, words with the pink edge,
  an underline on the current page's link, and the reason a button can't be pressed yet, said
  under it when someone presses or reaches it (not at rest, and not read out again after every add).
- **Do** design and check every new pairing in light and dark, on every surface it sits on, at
  level AA.
- **Do** hand a value from one tool to another after the `#`, which never reaches a server, and
  take it out of the address once it's read.
- **Do** draw a choice among a few short options (a unit, a format, the theme) as the footer's
  segmented pills: one pill-edged group, the chosen option filled in the text color.
- **Do** keep a row's height steady while its work is redone: room for its actions and one note
  from the first frame, and "Working…" in place of the result, not a spinner over it.
- **Do** use the drawn arrow wherever a link points onward.
- **Do** keep motion in CSS, gated on `motion-safe` or `prefers-reduced-motion: no-preference`:
  page cross-fades, the theme cross-fade (a view transition, when someone picks a theme or the
  device switches under System), the 4 px arrow nudge, the loading spinner, a PDF page's lift
  and glide (Svelte's own `animate:flip`, 220 ms, none under reduced motion), and Pick at random's
  reveal: the flicker (JavaScript timing, skipped under reduced motion), the landing settle, the
  three rings and names dealt in (`pick-*` in `app.css`). Nothing rises or
  reveals as it scrolls.
- **Do** open a tool page with its title: its symbol, its name in extra-bold tool-title type, and
  the introduction under it, lined up with the header and the tool.
- **Do** divide a tool's parts with plain hairlines under extra-bold part headings, and set items
  as rows between lines; keep a box only for a list checked line by line or a note asking for
  attention.
- **Do** keep every step of Split bill in the page, shown or hidden by its step, and bring a step on
  screen before focusing anything in it.
- **Do** count the bottom bar's "Next" in a view's one pink action: outlined until the step's own
  work has started.
- **Do** draw what will be printed or sent (a code, a document's pages) on a white sheet with a
  hairline edge in both themes, and anything set on that sheet in fixed colors that read on white.
- **Do** let a page be moved with one hand: a press lifts it, a press where it goes puts it down,
  with a way to cancel, and dragging only as an extra for a mouse.
- **Do** use Tailwind classes with the theme tokens and the shared classes in `src/lib/styles.ts`,
  never raw hex values in markup.

### Don't:

- **Don't** make the index read as a receipt, on any cue: no dashed lines, no gray-on-paper
  monochrome, no narrow column, no rows of entries as its front door. The owner turned down the
  line-item strip (#70) and the Device Map (#71) for exactly this. Rows belong to finding a tool
  (the search's answers, "All tools"), never in place of the fields.
- **Don't** give the index a metaphor: no map, no food carrier, no object for the tools to sit in.
  The owner turned down the Device Map (#71) and the Rantang (#73) for this.
- **Don't** draw the index as a column of stacked rounded boxes, or put cards, a legend or a hero
  over the fields; every tool is a field of the same size, never a smaller field, a row or a card.
- **Don't** round the index's fields, or draw an arc, rail, rim, dash or blurred shadow on the
  index.
- **Don't** use pink as decoration, or give pink two meanings in one view: a tool has one pink
  button, and the index has none: its starts are rose action lines, one in each field. The
  fields, the search, "All tools", the shelf, the code and the symbols are never pink.
- **Don't** list every tool in the header, or a fixed few for everyone: it holds the tools opened
  lately on this device, up to three, from 1024 px, and "All tools".
- **Don't** add a structural gray outside the palette. Its one exception, the error panel's raised
  border in dark mode (#4f4f4f), is a structural step above a palette gray; a new one needs the same
  reason, and a color change otherwise belongs in `@itrium/palettes`.
- **Don't** put a small uppercase heading, eyebrow, kicker or back link above a heading.
- **Don't** type arrows or chevrons as characters.
- **Don't** give the index's fields (beyond their 1 px hairlines), buttons, chips, the "All tools" panel, the code's sheet, a page's
  sheet at rest, the error panel, the bottom bar or the save bar a drop shadow.
- **Don't** dash anything at rest: the one dash is a place to put a lifted page, there only while
  one is lifted.
- **Don't** put Split bill's parts back in cards, or stack rounded boxes in a tool: the owner turned
  that down as "too many boxes".
- **Don't** put WhatsApp click-to-chat back in a card, draw a code on it again (it hands its link
  to QR code), put its message in a code it hands over, draw a dashed road under its actions, or
  show its link as raw monospace text.
- **Don't** put QR code's kinds in tabs above the main job, add words to the saved image, route a
  code through anything in between, or hide the code behind a disclosure.
- **Don't** fill a chosen segmented pill, a page's number or a place to put a page in pink, show a note for settings that are being
  redone, or put the warning sign on a fact that isn't a problem ("no details to keep").
- **Don't** gate Split bill's steps, number them, or mark one done: they are free, in any order.
- **Don't** invert the bottom bar on a dark page: it stays dark.
- **Don't** use `#000000` or pure white text on pink. Graphite is `#2b2b2b`.
- **Don't** put pastel pink text or lines on a light background, including the index's first field
  on a dark page; or rose text and deep-rose lines on graphite, including that field on a light
  page.
- **Don't** use a native `<select>`, inline styles, `data:` URLs, or anything from another domain.
- **Don't** add gradient text, icon-card rows, invented numbers, or a hero that pushes the tool off
  a phone screen.
- **Don't** set field text below 16px on touch screens.
- **Don't** put a band behind a tool's title: the band is the error page's alone.
