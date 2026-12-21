# Florabundant Nantucket — website concept

Static site (no build step). Open `index.html` or deploy the folder as-is on Vercel.
To preview locally: `python -m http.server 5173`, then <http://localhost:5173>.

Private design concept by dce labs. **Not a live ordering site** — nothing is sent,
no payment is taken, and every price on the page is a placeholder (`$ —`).

## Direction: "The Weekly List"

The site is laid out as Anita's cut list for the week rather than as a shop. A dated
masthead, a record voice set in IBM Plex Mono, display type in Fraunces, and Poppins
kept for interface text. In the flower section each name is an oversized serif line
that inks in as it reaches the middle of the screen, while the photograph lands in a
plate that stays put beside the list.

The page opens on a full-bleed photograph of the field with the type centred on it.
At the foot of it three flattened half-ellipses form a horizon; as the hero scrolls
they rise faster than the page and flatten out, so the curve sweeps up and hands the
reader to the chart band underneath. The front arc is the colour of that band, so the
hero opens straight into the page rather than ending at an edge. The arcs are wider
than the screen, which is what keeps the curve shallow, so `.hero` clips sideways
only (`overflow-x: clip`) and they can still grow upward out of their own box.

## Type

| Role | Face | Where it comes from |
| --- | --- | --- |
| Display (`--display`) | Fraunces variable, `opsz 9–144 / wght 300–700 / SOFT / WONK` | `img/fraunces-300-700.woff2`, latin subset |
| Record voice (`--mono`) | IBM Plex Mono 400/500 | `img/ibm-plex-mono-400.woff2`, `-500.woff2` |
| Interface (`--sans`) | Poppins 300/400/500/700 | the Florabundant brand kit |

Both new faces are SIL Open Font Licence 1.1 and are preloaded in `index.html` and
`build.html`. Acumin Pro, which the old stylesheet named but never loaded, is gone.

## Structure

- `index.html` — one page: hero, cut list, build-your-own, field story, services,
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
  | masthead | 6.01 | 6.02 | 6.15 | 6.11 | 6.10 |   4.5 |
  | nav      |    - |    - | 6.25 | 6.37 | 6.57 |   4.5 |
  | h1       | 3.79 | 3.33 | 4.78 | 4.52 | 4.54 |   3.0 |
  | lede     | 5.25 | 5.60 | 6.68 | 6.78 | 6.55 |   4.5 |
  | cta-2    | 6.44 | 6.70 | 7.03 | 6.48 | 5.88 |   4.5 |

  The h1 is held to the large-text threshold of 3.0 (it is 40px and up at every
  width); everything else is held to 4.5. The nav is hidden behind the menu button
  below 900px. The band over the masthead is pinned in pixels, not as a share of the
  hero's height, or the ratios drift with viewport height.
- The hero photograph carries alt text; the veil and the arcs are `aria-hidden`.

## Known limitation

`img/field-wide.webp` is 1024px wide, so the full-bleed hero upscales on screens
wider than that: about 1.9x at 1920. There is no larger original in the repository
and nothing here is generated, so the photograph is served as it is.
