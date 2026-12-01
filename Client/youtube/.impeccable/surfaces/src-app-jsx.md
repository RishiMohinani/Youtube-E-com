---
version: 1
slug: "src-app-jsx"
primary_target: "src/App.jsx"
related_targets: []
---

Scope: the whole storefront (every route in src/App.jsx: auth pages, services list, service detail, cart/checkout, purchases, orders, favourites, profile, about, contact, 404). Visitor mode: Operate.

Audience/job: reviewers of a portfolio piece clicking through as a YouTube creator buying channel-growth services. Task: find a service, inspect it, favourite it, buy it, see what you own.

Constraints: name "YouTube E-com Services" and YouTube red + the YouTube-style logo are binding. Per-user dark/light mode must keep working. No invented claims (PRODUCT.md).

## Direction contract

THESIS: Every service is introduced like a guest on air: a broadcast lower-third strap names it and a red tally light marks what is live for you. Refuses the category default of anonymous white cards with a red "Add to cart" button and a hero banner.

OWN-WORLD: Studio black shell (#0E0E10) over a warm neutral ground (light #F4F3F0 / dark #141416) with white or graphite panels; YouTube red (#E00020) reserved for tally state and primary actions only. Barlow Condensed (uppercase, tracked) for straps, headings and labels over Barlow for body; tabular figures for every price. One hairline weight for all rules; 6px radii; no gradients, no glass.
Raise from Warm Consumer App: red only on what is live or pressable.
Raise from Centre-Rail: one hairline weight; three neutrals plus red.
Raise from Boarding Pass: prices, GST and totals in tabular figures inside labelled segments, like a rundown sheet.
Raise from Crouwel: one 12-column grid; cards occupy whole cells.
Raise from Emission-Line: tally state is shape as well as colour (filled = in cart, ring = favourite, tick = owned).

STORY: The visitor sees the full catalogue at once, understands each service from its thumbnail and strap, filters by the category rundown or searches by name or budget, opens a service to read what it covers and its reviews, adds it to the cart (its tally lights), checks out with a clear rundown of items, discount and GST, and then finds it under My Purchases with its video.

FIRST VIEWPORT: (services page, 1440x900) 64px black top bar: logo left, nav (Services, My purchases, Orders, About, Contact), search field, then cart and favourites as channel-bug chips with counts and the avatar menu at right. Below it a 56px white rundown row of category tabs (All first, active tab filled black) with the sort select at its right end. Then a page heading in condensed uppercase with the count, and a 4-column grid of 16:9 thumbnails, each with its red-tabbed lower-third strap (category tab + title) anchored bottom-left, a tally light top-right, and a meta row (price in tabular figures with the struck original, primary action). The primary action is each card's button.

FORM: Broadcast lower-third and studio tally light, candidate 4 of 7 on the ordered list (thumbnail culture, Play Button plaques, video rental shelf, broadcast lower-third, film slate/call sheet, SMPTE test card, merch drop). seed:06975e4739b9c284. Signature interaction: the lower-third strap wipes in from the left (clip-path) on card hover/focus and on detail-page load; tally lights switch state with a short pulse. Motion grammar: exponential ease-out, 180-260ms, visible by default, reduced-motion respected.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
