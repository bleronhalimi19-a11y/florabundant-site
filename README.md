# Florabundant Nantucket — website concept

Static site (no build step). Open `index.html` or deploy the folder as-is on Vercel.
To preview locally: `python -m http.server 5173`, then <http://localhost:5173>.

Private design concept by dce labs. **Not a live ordering site** — nothing is sent,
no payment is taken, and every price on the page is a placeholder (`$ —`).

## Direction: "The Weekly List"

The site is laid out as Anita's cut list for the week rather than as a shop. A dated
masthead, a record voice set in IBM Plex Mono, display type in Fraunces, and Poppins
kept for interface text.

The flower section is a grid of cards, after the product cards on Agrumea Farm
(landing.love/sites/agrumeafarm). A card at rest is a quiet panel with one cut-out stem.
Under the pointer or keyboard focus it tilts, takes that flower's colour, and drawn
flowers open behind the stem. Where nothing hovers, a card opens while it is in the
middle of the screen. Colours and flowers are in `LOOK` in `js/site.js`; the drawings are
in `js/flora.js`, shared with the services scenes. The three "Ready to send" pieces have
no cut-out, so they show their photograph. Under 900px the first card takes a full row,
because nine cards in twos would leave the last one alone.

The page opens on a full-bleed photograph of the field with the headline centred on
it, and nothing else: no subline, no buttons. At rest the photograph has the frame to
itself. A single solid arc sits on top of it rather than in the layout, parked below
the frame; as the hero scrolls it slides up, so a white curve sweeps over the field
and hands the reader to the section underneath. It is the colour of that section, so
the hero opens into the page rather than ending at an edge.

Three details that are easy to undo by accident:

- One arc, not a stack, and it never changes opacity. Layered translucent bands
  greyed the photograph and read as stripes; fading a single arc in did the same and
  also let the hero's bottom edge show through underneath it as a hard line. The arc
  is solid at every point of the scroll and slides instead, clipped by `.hero-open`
  so nothing escapes into the section below.
- The arc's *width* sets how deep the curve looks: the wider the ellipse, the flatter
  the slice of it that crosses the screen. 132% is about the shallowest that still
  reads as a curve. It is wider than the screen, so `.hero` clips sideways only
  (`overflow-x: clip`) and the arc can still grow upward out of its own box.
- The hero image is `118%` tall at `top: -9%`, because the parallax moves it between
  `-4%` and `+6%` and a 100%-tall image drags its own edge into view at rest.
- The parked-below start is set in `js/motion.js`, not the stylesheet. That file
  returns early under reduced motion, so the resting styles are a curve that simply
  sits at the foot of the hero, which is what the reference site does at all times.

The section under the hero carries a much smaller top padding than the rest
(`.hero + .about`). The arc already hands over a band of paper, so with both that
band and a full `--section` run-up the curve ended and the page said nothing for
195-294px, and the hero and the next section read as two separate blocks instead of one
opening into the other. It is 143-184px now.

The page hides its scrollbar (`html{scrollbar-width:none}` and the WebKit
pseudo-element). Wheel, trackpad, touch, keyboard and programmatic scrolling are
untouched; only the visible bar goes. Checked that the document still scrolls and
that no layout gutter is reserved.

With no button in the hero, the basket is reached from the header, from the delivery
dock on a phone, from the Add buttons on the flower cards, and from the `#basket` link the
bunch builder sends people back with. All five were exercised after the change.

## About and services

Straight under the hero. The about statement inks in as it scrolls past (nothing is
pinned) and a highlighter follows over three key phrases, `<mark class="hl">`. Three
small photographs open inside the line; their width is reserved, so nothing re-wraps.

Services is a wheel of six names turned by the scroll, after a clip the client's side
supplied (TTM, "The creative toolkit for"). The name in the middle is inked, the others
curve away and fade, and the drawing on the right turns over to match. The names move
straight with the scroll, about one row each, as on ttm.supply: no pauses, snapping or
added easing, since any of them feels like the page sticking. The length of the hold is
the `--fs * 9` (phones `* 13`) in `.wheel .sv`.

- `js/services.js` draws the scenes from the flowers in `js/flora.js` (`zinnia`, `cone`,
  `rose`...) and turns the wheel. Text lives in `index.html`: the n-th name, the n-th
  article and the n-th entry in `SCENES` go together. It is a plain list: the first
  name has nothing above it and the last has nothing below.
- The screen is held only while `.wheel` is on `<html>` (`FB_WHEEL` in the head). Small
  or sideways phones, short windows and reduced motion get the same section unheld,
  with the names as buttons.
- It replaced the "More than bouquets" tabs, which covered the same work.
- Copy is rewritten from the about and service pages on florabundantnantucket.com and
  needs Anita's OK.

## Type

| Role | Face | Where it comes from |
| --- | --- | --- |
| Display (`--display`) | Fraunces variable, `opsz 9–144 / wght 300–700 / SOFT / WONK` | `img/fraunces-300-700.woff2`, latin subset |
| Record voice (`--mono`) | IBM Plex Mono 400/500 | `img/ibm-plex-mono-400.woff2`, `-500.woff2` |
| Interface (`--sans`) | Poppins 300/400/500/700 | the Florabundant brand kit |

Both new faces are SIL Open Font Licence 1.1 and are preloaded in `index.html` and
`build.html`. Acumin Pro, which the old stylesheet named but never loaded, is gone.

## Structure

- `index.html` — one page: hero, about, services, flower cards, build-your-own, field story,
  the grower, footer, and the four-step basket.
- `build.html` + `js/bunch.js`, `js/build.js` — the bunch builder; shares `css/site.css`
  and its tokens.
- `css/site.css` — 17 numbered sections, one token block at the top. Change a token,
  not a rule, where you can.
- `js/site.js` — ordering, address lookup, chart and routing. `js/motion.js` — the
  scroll layer; everything in it is decoration and the page is complete without it.

## Data and assets

- Map, roads and addresses: MassGIS (Massachusetts Bureau of Geographic Information),
  in `js/chart-data.js` (coastline), `js/geo-data.js` (chart + road graph) and
  `js/addresses.js` (9-1-1 address points).
- Brand: current Florabundant kit (wordmark, favicon, Poppins).
- Photos: from florabundantnantucket.com and Instagram; **reuse still to be confirmed**.
  Every photograph on the page is one of Anita's own. Nothing here is generated imagery.
- `img/<name>-380|-760|-1140.webp` are downscaled crops of the file beside them, built
  for `srcset`. Regenerate them if you replace a photograph.

## Performance notes

- All scripts are `defer`red.
- `js/addresses.js` (256 KB) is not in the document. It loads on idle, or on demand the
  first time someone types in the address field or opens the basket.
- The road graph and the drawn road network are built on first use, not at load.
- The intro sequence plays once per visit (`sessionStorage` key `fb-intro`).

## Accessibility

- Skip link to the content; visible focus ring on every control.
- The basket is a modal dialog with a focus trap; Escape closes it and focus returns.
- Reduced motion: `js/motion.js` does not run at all, `js/site.js` takes a static path
  for every animation, view transitions are off, and the page renders complete.
- Typing an address is the keyboard route to a destination. Tapping the chart is an
  enhancement on top of it, and the chart's label says so.
- White type on a sunlit photograph is a contrast risk, so the hero veil was tuned
  against measured pixels rather than by eye: the text is hidden, the area behind it
  is captured, and the 95th-percentile brightest pixel in that area is compared with
  the text colour. Worst-case ratios, 390 / 768 / 1024 / 1440 / 1920:

  | element  |  390 |  768 | 1024 | 1440 | 1920 | needs |
  |----------|-----:|-----:|-----:|-----:|-----:|------:|
  | masthead | 9.39 | 9.10 | 8.22 | 8.30 | 8.34 |   4.5 |
  | nav      |    - |    - | 9.28 | 9.35 | 9.46 |   4.5 |
  | h1       | 5.17 | 5.19 | 7.63 | 7.29 | 7.23 |   3.0 |

  The h1 is held to the large-text threshold of 3.0 (it is large text at every
  width, 29px at the smallest); everything else is held to 4.5. The nav is hidden behind the menu button
  below 900px. The band over the masthead is pinned in pixels, not as a share of the
  hero's height, or the ratios drift with viewport height.
- The hero photograph carries alt text; the veil and the arcs are `aria-hidden`.

## Known limitation

The hero uses `img/field-hero-wide*.webp` (1774x887), a wider and darker version of
the field photograph, positioned at 83% so Anita stays in the frame. It replaces
`img/field-hero*.webp` (1702x924, kept in the folder), itself a retouched and
apparently AI-upscaled version. Both were supplied by the client's side. Compared
with `img/field-wide.webp`: finer detail in Anita's face than the original holds, the
blurred leaves over it gone, the wire fence in the sky smoothed away. Get Anita's OK
on it before publishing; reverting is a one-line change to the `<img class="hero-bg">`
in `index.html`.

Upright phones and tablets (under 900px, portrait) get `img/field-hero-mobile*.webp`
instead, a tall 941x1672 version also supplied by the client's side. **Much of it is
not in the original photograph:** the deep sky above and the flower meadow in the
lower part were evidently generated. It should not be presented as a photograph of
the farm without Anita's agreement. It arrived with the headline painted into it;
that lettering was removed and the sky refilled, so the headline on screen is the
real `<h1>`. To revert, delete the `<source>` in the hero's `<picture>` and the
`orientation:portrait` block in `css/site.css`.

Landscape phones use the wide image, positioned at 90% to keep her in it.
