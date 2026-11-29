---
name: Tampa Bay Masjids
description: A phone-first masjid timetable that shows only confirmed times
colors:
  background: "#fbfaf9"
  foreground: "#23211e"
  card: "#ffffff"
  card-foreground: "#23211e"
  popover: "#ffffff"
  popover-foreground: "#23211e"
  primary: "#176248"
  primary-foreground: "#ffffff"
  secondary: "#f3f1ee"
  secondary-foreground: "#23211e"
  muted: "#f3f1ee"
  muted-foreground: "#55504a"
  accent: "#e6f0eb"
  accent-foreground: "#23211e"
  subtle-foreground: "#6b665f"
  destructive: "#a52a1a"
  destructive-foreground: "#a52a1a"
  border: "#e8e5e0"
  input: "#8c867d"
  ring: "#176248"
  success: "#176248"
  success-foreground: "#176248"
  info: "#1f4f8f"
  info-foreground: "#1f4f8f"
  warning: "#8f3a14"
  warning-foreground: "#8f3a14"
  sky: "#143c33"
  sky-foreground: "#ffffff"
  sky-sun: "#ffd88d"
  sky-muted: "#cfe0da"
  sky-night: "#0c1714"
  night-line: "#aebdf0"
  night-past: "#dbe3ff"
  night-third: "#d9c4ff"
  moon: "#f3ecd2"
  dusk: "#ff9a5c"
  brand: "#143c33"
  brand-foreground: "#fbfaf9"
  brand-action: "#ffffff"
  brand-action-foreground: "#143c33"
  logo-tile: "transparent"
  facebook: "#0866ff"
  facebook-foreground: "#ffffff"
  sun-core: "#ffdf87"
  sun-ring: "#ffbb5d"
  sun-ray: "#e89140"
typography:
  title:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 600
  masjid-name:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 700
  body:
    fontFamily: "Source Sans 3 Variable, system-ui, sans-serif"
    fontSize: "0.875rem"
    lineHeight: 1.35
  label:
    fontFamily: "Source Sans 3 Variable, system-ui, sans-serif"
    fontSize: "0.8125rem"
    lineHeight: 1.35
  arabic-name:
    fontFamily: "Noto Naskh Arabic, serif"
    fontSize: "1.0625rem"
    lineHeight: 1.6
rounded:
  md: "8px"
  lg: "10px"
  xl: "14px"
spacing:
  xs: "4px"
  sm: "6px"
  md: "10px"
  lg: "16px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.lg}"
    height: "44px"
  button-outline:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    height: "44px"
  time-next:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
  card-pinned:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.xl}"
    padding: "16px 12px"
---

# Design System: Tampa Bay Masjids

The directory palette and controls are defined in `src/styles/global.css` and the components.

## Overview

**Creative North Star: "The masjid notice board" (inferred)**

A phone-first timetable with a wider comparison layout on desktop. Warm neutrals carry the page; one green accent marks the next time, the selected item, links and actions; a warning colour marks anything the visitor should verify. Everything else is
quiet so every masjid and five times can be compared at a glance. The site follows the phone's light or dark setting unless the visitor picks Light or Dark in the footer.

**Key Characteristics:**

- A shared content width of up to 64rem.
- A table for comparison, with pinned masjids separated by a rule.
- State is shown by fill and weight as well as colour.
- Depth is limited to three levels: lifted surfaces, raised buttons, and everything else flat.

## Brand assets

- **Mark: the doorway of light** ([logo-mark.svg](public/logo-mark.svg)): three stepped pointed arches in deep gold, lamp gold and warm cream, two doors fully open inward and light spilling out. The doors’ lower edges and the floor light follow one perspective. Keep clear space around it and pair it with the full name “Tampa Bay Masjids” where space allows.
- **Small sizes** ([favicon.svg](public/favicon.svg)): one gold arch, the cream opening and wider doors, with no steps or floor light.
- **App icons:** render [app-icon.svg](docs/app-icon.svg) to `apple-touch-icon.png` (180px), `icon-192.png` and `icon-512.png` in `public/`. It is full bleed and keeps the art inside the maskable safe circle.
- **Mark colors** belong to the artwork only: `#174c40` tile, `#b48f3e`, `#e8c766`, `#fff6d6`, `#0f342b` door and an `#e9d184` beam that fades out. They do not change in dark mode and are not interface tokens.
- **Lockups:** mark beside the name in the header; mark centered above the name on the share card. The name is Source Serif 4 semibold. Do not stack “Tampa Bay” over “Masjids”.
- Use “Iqama, Jumu‘ah, and directions” when a short description helps identify the directory, but not in the site header.
- **Star lattice** ([lattice.svg](public/lattice.svg)): a faint eight-point star pattern, strongest at the edges and gone behind the middle. Only on the share card, never behind prayer times. It relates this site to its sister site, which keeps its own colors and mark; no personal name or photo is part of this brand.
- The [share card source](docs/social-preview.svg) shows what the directory offers: the mark, a serif headline, masjid logos, the five prayer names, then Jumu‘ah and directions. Show no times, because link previews outlive them. Keep the top-right corner clear for Facebook's info button, and keep text large enough to read on a phone.
- The logos and both fonts are embedded in the SVG as base64. Update the card when a listed logo changes; logo copies come from [the masjid logos](public/masjid-logos/).
- Edit the SVG and screenshot it at 1200 × 630, 1× scale, in headless Edge or Chrome as [the share PNG](public/social-preview.png). The shared page head uses that PNG for Open Graph and X cards; raise its `?v=` number there whenever the PNG changes.

## Colors

Warm neutrals and one green accent, taken from the logo, in both themes.
[global.css](src/styles/global.css) writes each raw colour once as a named primitive (`--stone-*`
for light neutrals, `--charcoal-*` for dark, `--green-*` and so on) and points the semantic tokens
at them with `var()`. Primitives are not Tailwind utilities: components use the semantic tokens only.

### The four rules

| Colour | What it tells the visitor |
| --- | --- |
| Neutrals | Page, cards, text and lines: most of the screen |
| One accent (`primary`) | The next prayer, the selected item, links and the main action |
| Status | Success, information, warning or error only |
| Sun | The sun chart only |

Colour that tells the visitor nothing is neutral. The site name, Arabic names and the quiet row
icons (Directions, Pin) are not green.

### Neutrals

- **Three surfaces:** page (`background`), card (`card`, `popover`) and inset (`muted`: time tiles
  and table heads). An opened row sits on `background` inside its card.
- **Three text strengths:** main (`foreground`), secondary (`muted-foreground`) and faded
  (`subtle-foreground`, for passed times). All three reach 4.5:1 on all three surfaces.
- **Lines:** `border` is the soft outline of surfaces, rows and outline buttons; `input` is the 3:1
  line around text fields and selects.

### Accent

- **Green** (`primary`): the next time, filled buttons, text links, selected tabs (Daily and
  Jumu‘ah alike), map markers and the next-prayer line.
- **Tint** (`accent`): the highlighted option and selected text.
- **Focus** (`ring`): 3px outline, 2px offset. On the brand and sun fills the outline uses their
  own text colours.

### Brand and sun

- **Brand fill** (`brand`, `brand-foreground`): the community footer box. Its Join button uses
  `brand-action`.
- **Facebook** (`facebook`, `facebook-foreground`): Facebook's logo only.
- **Logo tile** (`logo-tile`): a small tile behind each masjid logo. Transparent in light mode;
  white in dark mode so dark lettering stays readable. Dark mode also dims logos to 84% brightness.
- **Sun chart** (`sky*`, `sun-*`, `sky-night`, `night-*`, `moon`, `dusk`): the sun panel and nothing
  else. By night it uses a deeper sky.

### Status

"Check with the masjid" and "Checked Nov 15" markers are warnings (`warning-foreground`). The
What's new labels use `success`, `info` and `warning`, and each has its word, so colour is never
the only cue.

**Status contract** (`success`, `info`, `warning`, `destructive`, the same convention as shadcn/ui and Cnippet UI):
- `x` is the solid status colour. Use it for a fill, a strip or an icon. It also appears faintly as a background, as `bg-x/8`, and as a border, as `border-x/32`.
- `x-foreground` is the text colour. Use it on the faint tint or directly on `background` or `card`. Never draw `x-foreground` on a solid `x` fill, because the two are the same colour.
- Use the `Badge` and `Alert` status variants rather than repeating tint classes. `src/lib/colors.test.ts` checks every foreground at 4%, 8% and 16% over `background` and `card`, in both themes, at 4.5:1.

### Dark theme

Set in the `@variant dark` block of [global.css](src/styles/global.css). Sun, night and sky text
tokens keep their light values.

| Token | Light | Dark |
| --- | --- | --- |
| `background` | `#fbfaf9` | `#111110` |
| `card` | `#ffffff` | `#191918` |
| `popover` | `#ffffff` | `#20201e` |
| `muted` / `secondary` | `#f3f1ee` / `#f3f1ee` | `#242422` / `#242422` |
| `border` | `#e8e5e0` | `#2c2c29` |
| `input` | `#8c867d` | `#6f6e68` |
| `foreground` | `#23211e` | `#eeeeec` |
| `muted-foreground` | `#55504a` | `#b4b3ad` |
| `subtle-foreground` | `#6b665f` | `#94938d` |
| `primary` | `#176248` | `#55c79d` |
| `primary-foreground` | `#ffffff` | `#06150f` |
| `accent` | `#e6f0eb` | `#17332b` |
| `ring` | `#176248` | `#55c79d` |
| `success` | `#176248` | `#8fd9b0` |
| `info` | `#1f4f8f` | `#9cc2ff` |
| `warning` | `#8f3a14` | `#ff9f80` |
| `destructive` | `#a52a1a` | `#ff9a8a` |
| `brand` / `brand-foreground` | `#143c33` / `#fbfaf9` | `#152621` / `#eeeeec` |
| `brand-action` / `brand-action-foreground` | `#ffffff` / `#143c33` | `#55c79d` / `#06150f` |
| `sky` | `#143c33` | `#152621` |

Rules for dark mode: feature code uses tokens only, never `dark:` classes or `.dark` selectors; add a dark value to every token that the dark block changes; keep every pair in `src/lib/colors.test.ts` passing in both themes.

### Named Rules

**The Next Time Rule.** Among times, only the next one gets a solid `primary` fill, flat, with no shadow. The other solid `primary` fills are raised buttons that name an action, such as the pinned card's Directions.

## Typography

**Headings** (`h1` to `h3`, including the site name and pinned masjid names): Source Serif 4, with Georgia as fallback. **Everything else:** Source Sans 3, with the system UI font as fallback. Arabic names use Noto Naskh Arabic, with a serif fallback. All fonts are self-hosted. `body` sets `font-size-adjust: 0.52` because both Source faces look small at their nominal size.

### Hierarchy

- **Title** (Source Serif 4 semibold, 1rem below 22.5rem, 1.125rem on phones and 1.5rem from 40rem): site name.
- **Masjid name** (700, 1.125rem): pinned card heading and Arabic name.
- **Body** (400, 0.875rem): general text; the search field is 1rem.
- **Label** (0.8125rem): table, tiles, sources. This is the smallest size on the site.

Times use tabular numerals. Passed times drop to regular weight.

## Layout

Header, directory and footer share a fluid 64rem shell. The schedule selector applies to pinned
masjids and the directory. Pinned masjids use two columns from 48rem. The directory switches to
a labeled list below 42rem of available width. Daily time tiles wrap with `auto-fit` from 3.15rem;
from 16rem of their own width (18rem when pinned), tiles stay in one line with Maghrib 1.7 times
(pinned: twice) as wide, so sunset wording does not wrap;
Jumu‘ah times use tiles at a fixed 4rem. Say once per masjid's set whether they are khutbah
starts, service starts or iqama: in the label beside a card's or opened row's tiles ("Jumu‘ah
khutbah"), or in one muted caption under the table's. Say nothing when the source does not. Never
label each tile. An opened row or card reads Jumu‘ah, name and address, the masjid's own links and Share,
then a source footnote with "Report a wrong time", which appears only beside shown times.
Directions are visible in every row. In the narrow list each row opens with the arrow, mark and name, with Directions and Pin as two square icon buttons at the top right; the place line sits below them at full width, then the times. With enlarged text (a list under 17rem wide) the two buttons move below the place line. Pinned cards open the same way, with Directions filled and Unpin beside it; the arrow and name open the card's details, and their buttons move down below 18rem. Controls and rows keep their size when a button is tapped or the list is sorted: progress and success show inside the control, only a failure adds a line, and the place line stays one line, cutting the area short and never the distance. The area map loads on request after the timetable.
The sun panel sits under the pinned masjids and above search. It always shows the next calculated prayer start with its countdown, the start that just passed (so it never reads as a rival to a masjid's next iqama), and the solar chart, whose live sun uses a ray symbol. Tapping it opens the location button and the list of calculated starts in place. From Maghrib until Fajr the panel shows the night: the chart is the sun's depth below the horizon mirrored into an arc, with Isha, the last third, Fajr and sunrise marked, the night's length inside it, and a crescent that marks the time (not the moon's position or phase). The list then shows the night's times, including Islamic midnight. The day curve folds into the horizon and the night curve springs out of it as the sun is carved into the crescent; the flip plays only when Maghrib arrives on an open page (or on returning to it), and Fajr reverses it. A fresh load opens straight in day or night, and the sun or moon eases along that arc from its start to now. Reduced motion places it without gliding and only crossfades the flip. Where the night cannot be calculated the day chart stays. The header is a slim one-row bar on the card fill with a single line below, not sticky: the doorway mark and the name in Source Serif 4 semibold on the left, linking home, and an outline button to the Facebook group on the right, led by Facebook's own logo (`facebook` blue with a `facebook-foreground` f, the same in both themes and on the footer button) ("Join" below 30rem, "Join our Facebook group" above, and the full phrase to screen readers at every width). It is 64px tall on phones and 72px from 40rem; with enlarged text the button wraps below the name. The footer opens with the community call to action in a lifted brand-fill box (navy with a paper button in light, ink blue with a gold button in dark). Below it a full-width band on the card fill, with a line above, holds the mark, name and description beside two headed link columns, Directory and Contact (stacked on phones), then the location and AI notes and, last on the page, the Theme switch.

What's new is a narrow single column: a timeline with no cards, one entry per day, newest first and marked with a solid `primary` dot, each change led by its label.

## Elevation & Depth

Three levels, set as tokens in [global.css](src/styles/global.css) with their own light and dark values. Components use the utilities, never raw shadows or `dark:` classes.

| Level | Utility | Used by |
| --- | --- | --- |
| Soft lift | `shadow-lift` | Pinned card, sun panel, masjid list and table, map popup, footer community box, no-JavaScript cards |
| Button lift | `shadow-button` (filled), `shadow-button-outline` (outline), `shadow-brand-action` (footer Join) | Pressable filled and outline buttons: pinned Directions, narrow-row Directions, WhatsApp, Search, Show map, Nearest, Share this page, header and footer Join |
| Flat | none | Time tiles, next-time pill, tabs, table row actions, quiet actions |

A raised button sinks 1px and takes `shadow-pressed` while pressed; a switched-on Nearest stays sunk. Keyboard focus keeps the lift and adds the outline. Surfaces keep a border, so they still separate in high contrast mode, where shadows disappear.

## Shapes

10px controls, 14px cards, 8px time tiles. The Daily / Jumu‘ah selector is underlined tabs, a line under the chosen one, with no box.

## Components

[Cnippet](https://ui.cnippet.dev/) components (shadcn registry, Base UI) live in
`src/components/ui/`; `map.tsx` is separate vendored map code. Add one with
`pnpm exec shadcn add @cnippet/<name>`. They are adjusted here to this document: project tokens and
shadows, the global focus outline, `touch` sizes and the browser's search clear button. Compare
with `--diff` before overwriting one, so those adjustments are not lost.

- **Button** `size="touch"`: at least 44px both ways, label may wrap. Links use `buttonVariants`
  on an `<a>`. Variants: `destructive` (a filled red action), `toggle` (an outline button that stays
  sunk while on, such as Nearest, with a heavier outline in forced colours). A loading spinner takes
  its variant's text colour.
- **Alert** (`success`, `info`, `warning`, `error`): a bordered message with a tint. The map's
  "Map unavailable" notice uses `warning`.
- **Text link**: underlined, `primary`, from `textLinkVariants` in `src/components/ui/text-link.ts`
  (`size="touch"` for a 44px line of its own).
- **ToggleGroup** `variant="underline"` `size="touch"`: tabs with a 2px line under the chosen one.
  When selected, both use `primary`. The footer Theme
  switch (Auto, Light, Dark) uses the same `primary` underline. Auto saves nothing.
- **InputGroup** `size="lg"`: search, with its icon inside the field, 52px tall with 16px text. The
  directory's search and the style guide's sample both use it. Close search stays a separate
  button, which wraps below with enlarged text.
- **Select**: the map's masjid picker, `size="touch"`, with 44px options.
- **Card**: pinned card, sun panel, narrow masjid list, map popup and footer community box.
- **Timeline**: the days on What's new. Its dots and line are decoration and hidden from screen readers.
- **Badge**: Jumu‘ah time tiles (`time`), the table's next-time pill (`pill`) and What's new labels
  (`pill`, variants `success`, `info`, `warning`, `secondary`). Flat. Status tints are 8% of the
  colour in light and 16% in dark.
- **Spinner**: inside Nearest and Use my location while they work.
- **Skeleton**: the box behind "Loading map…".
- **Collapsible**: pinned masjid and narrow-list row whose arrow and name open details in place,
  and the sun panel. The height eases open; reduced motion skips it.
- **Table**: row header is a disclosure button; `containerProps` names the scrolling region.
- **Empty**: no search results and the missing page.

### Action hierarchy

- Use links for destinations, including email and in-page navigation, and buttons for commands
  that change state. Keep the same label for the same action across the directory.
- Match weight to value. The primary next step in a group is filled, a useful next step is
  outlined, and an occasional action is quiet (the ghost variant: icon and label or icon alone, no
  border or lift, `muted-foreground` at regular weight). A link may use any of these while
  retaining link semantics.
- Use underlined text links for supporting sources, jump links, and reporting a wrong time. Keep
  them recognizable before hover, keyboard accessible, and large enough to use on touch screens.
- Keep Directions prominent on pinned cards and quiet in the comparison list, where a filled
  control in every row would compete with the times. Table-row Directions and Pin are
  `muted-foreground` at regular weight, with icons and 44px targets. Narrow-row Directions is a
  44px outline button with a `muted-foreground` icon; pinned Directions is the same square, filled.
  Narrow-row Pin and the pinned card's Unpin are quiet icons of the same size. All keep their names
  for screen readers.
- In an opened row or card, WhatsApp is outlined on its own line; Website, Full page and Share are
  quiet, in one row that wraps when it must.
- Outline buttons use the card fill, the soft `border` line and the outline lift. The no-JavaScript list uses text links for
  its destinations so the fallback remains simple and readable.

## Do's and Don'ts

- Do use the tokens; add a token before adding a colour.
- Do keep every control at 44px and every text at 0.8125rem or larger.
- Do show "Check with the masjid" wherever a confirmed, fresh time is missing.
- Do use `primary` only for the next time, the selected item, links and actions.
- Don't colour a name, heading or quiet icon green just for decoration.
- Don't add a shadow level, or lift anything in the flat row above, without a new design decision.

## Masjid logos

Use the marks published by the organizations below. Keep the visible masjid name beside each mark.
Use the event organizer’s mark for USF Jumu‘ah. A listing without a logo, such as Omar or Abu
Bakr, shows a mosque icon in a muted tile of the same size.

| Listing | Source |
| --- | --- |
| Al-Qassam | [Islamic Community of Tampa](https://ictampa.org/) |
| ISTABA | [Islamic Society of Tampa Bay Area](https://istaba.org/) |
| TMC and USF Jumu‘ah | [The Muslim Connection](https://tmcflorida.org/) · [USF schedule organizer](https://tmcflorida.org/jummah-time) |
| Daarusalam | [Islamic Society of New Tampa](https://www.newtampamasjid.org/) |
| IC of Wesley Chapel | [Islamic Community of Wesley Chapel](https://icwc.us/) |
| An-Noor | [Masjid An-Noor](https://www.wesleychapelmasjid.org/) |
