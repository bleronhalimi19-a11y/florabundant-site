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
