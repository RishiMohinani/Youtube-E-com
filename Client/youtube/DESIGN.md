---
name: YouTube E-com Services
description: A storefront for YouTube growth services, staged like a broadcast control room.
colors:
  shell: "#0E0E10"
  shell-ink: "#FFFFFF"
  shell-ink-2: "#B9B9C0"
  shell-rule: "#34343A"
  ground: "#F4F3F0"
  panel: "#FFFFFF"
  ink: "#1B1B1F"
  ink-2: "#4E4E55"
  ink-3: "#66666E"
  rule: "#D6D4CF"
  tally-red: "#E00020"
  tally-red-hover: "#C2001B"
  tally-red-soft: "rgba(224, 0, 32, .12)"
  ok: "#1F7A3E"
  dark-shell: "#08080A"
  dark-shell-rule: "#2A2A30"
  dark-ground: "#141416"
  dark-panel: "#1C1C20"
  dark-ink: "#EDEDEF"
  dark-ink-2: "#BDBDC4"
  dark-ink-3: "#9A9AA3"
  dark-rule: "#2F2F35"
  dark-tally-red-soft: "rgba(255, 60, 80, .16)"
  dark-ok: "#4FBF75"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(34px, 4.2vw, 52px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.005em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(26px, 2.6vw, 32px)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "0.01em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.02em"
  strap:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "0.01em"
  price:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "tnum"
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  lede:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    letterSpacing: "0.1em"
  button:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    letterSpacing: "0.08em"
rounded:
  xs: "3px"
  sm: "4px"
  md: "6px"
  pill: "13px"
  full: "50%"
spacing:
  "4": "4px"
  "8": "8px"
  "12": "12px"
  "16": "16px"
  "24": "24px"
  "32": "32px"
  gutter: "clamp(16px, 3vw, 48px)"
  "48": "48px"
  "64": "64px"
  "80": "80px"
components:
  button-primary:
    backgroundColor: "{colors.tally-red}"
    textColor: "{colors.shell-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.tally-red-hover}"
    textColor: "{colors.shell-ink}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.panel}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.sm}"
  button-quiet-hover:
    backgroundColor: "{colors.tally-red-soft}"
    textColor: "{colors.ink}"
  input:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "10px 12px"
    height: "44px"
  top-bar:
    backgroundColor: "{colors.shell}"
    textColor: "{colors.shell-ink}"
    height: "64px"
  rundown-tab:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    typography: "{typography.button}"
    rounded: "{rounded.xs}"
    padding: "7px 14px"
  rundown-tab-active:
    backgroundColor: "{colors.shell}"
    textColor: "{colors.shell-ink}"
  service-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "14px 16px 16px"
  lower-third-tab:
    backgroundColor: "{colors.tally-red}"
    textColor: "{colors.shell-ink}"
    padding: "5px 8px"
  lower-third-strap:
    backgroundColor: "{colors.shell-ink}"
    textColor: "{colors.shell}"
    typography: "{typography.strap}"
    padding: "7px 12px"
  tally:
    backgroundColor: "rgba(14,14,16,.78)"
    textColor: "{colors.shell-ink}"
    rounded: "{rounded.pill}"
    height: "26px"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.xs}"
    padding: "3px 9px"
  checkout-panel:
    backgroundColor: "{colors.shell}"
    textColor: "{colors.shell-ink}"
    rounded: "{rounded.md}"
    padding: "24px"
---

# Design System: YouTube E-com Services

## Overview

**Creative North Star: "On Air"**

The store is a studio control room. A black broadcast shell frames every page, and each service is introduced the way television introduces a guest: a lower-third strap, a red category tab and a bold condensed title, anchored bottom-left on a 16:9 frame. State is told with tally lights, the small lamps that tell a presenter which camera is live. Red belongs to what is live (in your cart, the active tab underline, the recording dot) and to what you press to buy. Everything else is warm-neutral ground, white or graphite panels and one hairline.

Density is catalogue-dense, not airy: the full service list is visible at once in a four-column grid, with figures set like a rundown sheet (labelled rows, tabular numerals, a heavier rule above the total). Motion is short and exponential, and it is visible by default: straps wipe in from the left, lamps pulse once when their state changes. The world rejects the generic store look: anonymous white cards, a hero banner, gradients and glass.

**Key Characteristics:**
- Studio-black shell (top bar, footer, mobile tab bar, dialog headers, checkout and profile panels) over a warm neutral ground.
- Barlow Condensed, uppercase and tracked, for everything a broadcaster would put on screen; Barlow for reading.
- The lower-third strap is the signature device, wiping in with a clip-path.
- Tally state is shape as well as colour: filled lamp = in cart, ring = saved, tick = owned.
- One hairline weight (1px), radii between 3px and 6px, flat at rest.
- Light and dark themes switched per user via `data-theme` on the root element.

## Colors

Three neutral families (shell, ground/panel, ink) plus one broadcast red.

### Primary
- **Tally Red** (tally-red): YouTube red, a binding brand colour. Used for primary buttons, the logo plate, the active nav underline, lower-third category tabs, the in-cart lamp, stars, focus rings, selection, carets and the REC dot. Its hover is **Pressed Red** (tally-red-hover). Same value in both themes.
- **Red Wash** (tally-red-soft, dark-tally-red-soft): a translucent red used only as a hover/selection wash (quiet buttons, tabs, menu items, table rows) and the input focus halo.

### Neutral
- **Studio Black** (shell / dark-shell): the broadcast shell: top bar, footer, mobile tab bar, dialog headers, auth stage, checkout and profile panels, the active rundown tab.
- **Monitor White** (shell-ink) and **Monitor Grey** (shell-ink-2): text on the shell; grey for idle nav and secondary shell copy.
- **Shell Rule** (shell-rule / dark-shell-rule): hairlines on the shell.
- **Warm Ground** (ground / dark-ground): page background, a warm off-white in light, near-black in dark.
- **Panel** (panel / dark-panel): cards, inputs, menus, dialogs, the rundown row.
- **Ink 1-3** (ink, ink-2, ink-3 and dark variants): primary text, secondary text and descriptions, tertiary labels and placeholders.
- **Rule** (rule / dark-rule): the one hairline colour for borders and dividers on the ground.

### Tertiary
- **Owned Green** (ok / dark-ok): only for the "ok" status chip and success toast icon.

### Named Rules
**The Live-or-Pressable Rule.** Red appears only on something that is live (a state the user has set) or something the user presses to act. Never as decoration, section fill or text colour for headings.

**The Fixed Strap Rule.** The lower-third strap is always white with studio-black type and a red tab, in both themes, because it sits on video imagery, not on the page.

**The On-Dark Rule.** A shell-coloured panel inside a page (checkout, profile summary) re-scopes the ink and rule tokens to light-on-dark values with the `on-dark` modifier rather than hard-coding colours.

## Typography

**Display Font:** Barlow Condensed 700 (with Arial Narrow, sans-serif), self-hosted woff2, latin and latin-ext subsets
**Body Font:** Barlow 400/700 (with system-ui, sans-serif), self-hosted woff2

**Character:** Condensed, uppercase, tracked display type reads like on-screen broadcast graphics; plain Barlow keeps descriptions and forms quiet and legible.

### Hierarchy
- **Display** (700, clamp 34-52px, 1.0, uppercase): one page heading per page.
- **Headline** (700, clamp 26-32px, 1.05, uppercase): section headings, empty-state titles, the order rundown title.
- **Title** (700, 20px, 1.1, uppercase): card-level and dialog headings.
- **Strap** (700, 20px; detail-page variant clamp 26-40px): lower-third titles, clamped to two lines.
- **Price** (700, 24px; large 40px, tabular figures): every price, with the struck list price in Barlow 14px ink-3 beside it.
- **Body** (400, 16px, 1.55): descriptions and forms. Lede at 17px ink-2 capped at 62ch; prose capped at 68ch.
- **Label** (700, 13px, 0.1em tracking, uppercase): field labels, table headers, fieldset legends. Buttons, tabs, chips and tally text use the same condensed uppercase voice at 12-17px with 0.06-0.12em tracking.

### Named Rules
**The Tabular Money Rule.** Every price, count, discount, GST line and total uses tabular figures, set in labelled rows (a "rundown sheet"): key on the left in ink-2, figure on the right, a full-ink hairline above the total row.

**The On-Screen Voice Rule.** Condensed uppercase is for things a broadcast would put on screen (headings, straps, labels, buttons, tabs). Running text is never uppercase.

## Layout

One fluid container fills the viewport width (capped at 2200px for ultra-wide screens) with a side gutter of clamp(16px, 3vw, 48px). Every page fills the viewport height: `#root` is a flex column and `main` grows, so the footer sits at the bottom of short pages. Card grids use auto-fill columns no narrower than 280px. Pages sit in `oa-main` with 32px top and 80px bottom padding (24/48 on mobile). Page layouts use one 12-column grid with 24px gaps; regions take whole spans (cart 8 + checkout 4, profile 4 + 8, contact 5 + 7, detail media 8 + sticky buy box 4) and collapse to a single column at 900-960px.

The service grid is 4 columns at full width, 3 at 1200px, 2 at 900px (16px gap) and 1 at 560px. Cards occupy whole cells.

The shell is a sticky 64px top bar followed by a sticky 56px rundown row of category tabs (which goes static at 720px). Between 1240px and 860px the shell tightens and the logo drops its wordmark; at 860px the nav moves to a fixed four-item bottom tab bar on the shell colour, and the body gains 64px bottom padding. Sticky side panels (detail buy box, checkout) sit at top 88px.

Spacing steps observed in reuse: 4, 8, 12, 16, 24, 32, 40, 48, 64, 80px.

Breakpoints: 560, 600, 720, 800, 860, 900, 960, 1240, 1300px (max-width queries); the long search hint shows from 1400px. Card grids need no breakpoints (auto-fill).

## Elevation & Depth

Flat at rest, separated by hairlines and by the contrast between the black shell and the light ground. Shadows appear as a response to state or for floating layers only.

### Shadow Vocabulary
- **Lift** (`box-shadow: 0 8px 24px -12px rgba(14,14,16,.35)`; dark `0 10px 28px -12px rgba(0,0,0,.7)`): card hover/focus and the avatar dropdown menu.
- **Dialog** (`box-shadow: 0 30px 80px -20px rgba(0,0,0,.6)`, backdrop `rgba(8,8,10,.72)`): modal dialogs only.
- **Strap Shadow** (`filter: drop-shadow(0 4px 10px rgba(0,0,0,.35))`): keeps the lower-third legible over any thumbnail.
- **Lamp Halo** (`box-shadow: 0 0 0 3px rgba(224,0,32,.3-.35)`): the lit in-cart lamp.

### Named Rules
**The Flat-By-Default Rule.** Panels rest flat with a 1px rule border; the lift shadow appears only on hover, focus or for menus and dialogs.

## Shapes

Small, firm corners from one short scale: 3px for tabs, chips, thumbnails and pager-like details; 4px for buttons, inputs, search and the auth frame; 6px for panels, cards, menus, dialogs and toasts. Circles are reserved for lamps, avatars, the favourite button and the play badge; the tally capsule is a 26px pill. The lower-third pieces are square-cornered blocks, like broadcast graphics. Every border is the same 1px hairline (`--hair`); the only heavier lines are the 3px red active-nav underline (inset box-shadow), the 2px focus outline and 2px link underlines.

## Components

### Buttons
Confident, condensed and uppercase, like a control-desk key.
- **Shape:** 4px radius, 40px tall (32px small, 48px large), 1px border.
- **Primary:** Tally Red fill, white text. Hover goes to Pressed Red. Used for the one buying action per card or panel.
- **Outline (default):** transparent with an ink border and ink text; hover inverts to an ink fill with panel-coloured text.
- **Quiet:** borderless ink-2 text; hover lays down the red wash.
- **States:** 180ms colour transitions on the house ease; active presses down 1px; disabled is 50% opacity; loading shows a 16px currentColor spinner.

### Chips
- **Style:** condensed uppercase 12px, 3px radius, 1px rule border, ink-2 text.
- **Variants:** ok (green text and border), red (solid red, white text) for live states.

### Cards / Containers
- **Corner Style:** 6px.
- **Background:** panel, 1px rule border.
- **Shadow Strategy:** flat; lift shadow and ink-3 border on hover or focus-within.
- **Internal Padding:** 14-16px on service cards, 24px on form and buy panels, 48px on empty states.
- **Shell panels:** checkout and profile summary use the studio-black fill with the `on-dark` token scope.

### Inputs / Fields
- **Style:** 44px min height, 10px 12px padding, 1px rule border, 4px radius, panel fill. Label above in the condensed 13px label style, ink-2.
- **Hover:** border to ink-3.
- **Focus:** border goes Tally Red with a 3px red-wash halo.
- **Disabled:** 70% opacity.

### Navigation
- **Top bar:** sticky 64px studio-black bar: logo (red rounded play plate plus condensed wordmark), nav links in Barlow 15px Monitor Grey, white on hover, active link white with a 3px red underline drawn as an inset shadow at the bar's bottom edge. Search is a transparent outlined field that turns red-bordered on focus.
- **Channel bugs:** cart and favourites are outlined condensed chips with tabular counts and a lamp that lights red when non-empty.
- **Rundown row:** sticky 56px panel strip of category tabs; idle tabs are ink-2 text with a red-wash hover, the active tab is filled studio black (ink fill in dark mode). The sort select sits at its right end.
- **Mobile:** below 860px a fixed bottom tab bar on the shell, four condensed uppercase items, active item white with a 3px red top rule.
- **Footer:** studio black, three columns collapsing to one at 720px, condensed uppercase column heads.

### Lower-Third Strap (signature)
A red category tab (condensed 12px, 0.12em tracking) joined to a white strap carrying the title in condensed 20px studio-black, clamped to two lines, anchored 14px from the bottom-left of a 16:9 thumbnail with a drop shadow. A large variant (40px max) names the service on the detail page and the profile card. It wipes in from the left (`clip-path: inset(0 100% 0 0)` to `inset(0)`): the tab over 280ms, the strap over 500ms with a 60ms delay, replayed on card hover/focus and played once on detail-page load. It is readable at rest; reduced motion removes the wipe.

### Tally Light (signature)
A 26px dark translucent capsule at the thumbnail's top-right with a 10px lamp and a condensed label. Owned beats in-cart beats saved: **Owned** = white lamp with a tick, **In cart** = filled red lamp with a halo that pulses once on change, **Saved** = red ring. The favourite toggle is a 34px dark circle at top-left that turns white with a red heart when pressed.

### Rundown Sheet
Labelled rows of key (ink-2) and figure (tabular, right-aligned), each separated by a hairline; the total row has a full-ink hairline above and condensed 26px uppercase figures. Used for checkout, order totals and profile details.

### Dialog
Native `<dialog>`, 720px (1100px wide variant), 6px radius, studio-black header with an outlined close button, dark translucent backdrop, drops in over 220ms.

## Do's and Don'ts

### Do:
- **Do** keep red to live state and primary actions (tally-red, hover tally-red-hover, wash tally-red-soft).
- **Do** introduce every service image with the lower-third strap and, when the user has set state on it, a tally light.
- **Do** show state by lamp shape as well as colour: filled for in cart, ring for saved, tick for owned.
- **Do** set every price and total in tabular figures inside labelled rundown-sheet rows.
- **Do** use the single 1px hairline (`--hair`) with the rule colour for every border and divider.
- **Do** use the house ease `cubic-bezier(.16, 1, .3, 1)` with 150-260ms state transitions and 280-600ms wipes, and respect `prefers-reduced-motion`.
- **Do** place new pages on the 12-column grid with whole-span regions and the fluid gutter.
- **Do** define any new colour as a token on `:root` with a `[data-theme="dark"]` counterpart.

### Don't:
- **Don't** use red for decoration, large fills, heading text or backgrounds.
- **Don't** add gradients, glass or blur to surfaces.
- **Don't** introduce a second border weight or radii above 6px on rectangular surfaces.
- **Don't** set running text in uppercase or in Barlow Condensed.
- **Don't** add hero banners or invented proof (customer counts, founding dates, testimonials).
- **Don't** recolour the lower-third strap per theme; it is white-on-video in both.
