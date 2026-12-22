/* What we do: a wheel of six service names turned by the scroll, and a drawn scene for the one in the middle.
   The drawings are made here from the flowers in js/flora.js, so they stay sharp at any size.
   Where the screen is not held (reduced motion, short screens) the names are simply buttons. */
(function () {
  const root = document.querySelector('.sv');
  if (!root) return;
  const $ = (s, r = root) => r.querySelector(s);
  const $$ = (s, r = root) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = window.gsap && !reduce ? window.gsap : null;

  const { C, n1, at, petal, ring, zinnia, daisy, daff, rose, thistle, cone, tulip, leaf, fern, spire, stem, pine, berries, oak, bee } = window.FLORA;

  // a loose piece that bobs on its own
  const part = (x, y, r, s, inner) => at(x, y, r, s, `<g class="bob">${inner}</g>`);
  const fixed = (inner) => `<g>${inner}</g>`;

  // ---------- six scenes, drawn around 0,0 in a 600 x 540 frame ----------
  const SCENES = [
    { // garden design + install: a spade in a planted bed
      c: '#DCE8CF', art:
        fixed(at(-96, 128, -12, 1.25, fern(150)) + at(112, 128, 14, 1.2, fern(140, '#6FA37E'))
        + at(0, 0, 5, 1, `<path d="M-7-150H7V60H-7Z" fill="${C.wood}"/><path d="M-3-146V56" stroke="#C98A5C" stroke-width="3"/><path d="M-34-176C-34-196 34-196 34-176L10-146H-10Z" fill="none" stroke="${C.wood}" stroke-width="12" stroke-linejoin="round"/><path d="M-46 46Q0 34 46 46V112Q40 160 0 182Q-40 160-46 112Z" fill="${C.steel}"/><path d="M0 52V158" stroke="${C.steel2}" stroke-width="5" stroke-linecap="round"/><path d="M-12 20H12V62H-12Z" fill="${C.steel2}"/>`)
        + stem('M10 96C-46 70 46 36-2 4C-42-24 44-54 4-92C-14-112 6-124 14-132', 5) + at(-24, 66, -70, .62, leaf(54, 17)) + at(30, 40, 62, .62, leaf(54, 17)) + at(-24, -16, -64, .6, leaf(54, 17)) + at(28, -52, 66, .6, leaf(54, 17)) + at(-10, -104, -50, .5, leaf(54, 17))
        + at(-24, 24, 0, .62, daisy(C.cream)) + at(25, -22, 0, .56, zinnia(C.pink, '#F3A9B9', C.wine)) + at(-13, -72, 0, .56, daisy('#fff')) + at(19, -128, 0, .55, zinnia(C.coral, C.butter, C.rust))
        + stem('M-122 150C-126 90-130 50-128-10') + stem('M-70 150C-68 110-74 90-74 62') + stem('M126 150C124 100 132 60 128 14') + stem('M74 150C76 120 78 100 78 84')
        + at(-124, 90, -58, .8, leaf(56, 16)) + at(-126, 60, 54, .7, leaf(56, 16)) + at(127, 88, 58, .8, leaf(56, 16)) + at(129, 64, -52, .7, leaf(56, 16))
        + at(-128, -8, -5, 1.2, cone()) + at(128, 14, 5, 1.05, cone()) + at(-74, 58, 0, .98, zinnia(C.rust, C.coral, C.wine)) + at(78, 82, 0, .92, zinnia(C.butter, '#F9DE8E', C.gold))
        + `<path d="M-196 160C-150 118-92 128-52 130C-14 118 38 122 70 130C122 122 164 128 198 160C150 190-150 190-196 160Z" fill="${C.bark}"/><path d="M-160 156q14-9 28 0M-84 162q12-8 24 0M-10 154q12-8 24 0M66 163q12-8 24 0M128 155q12-8 24 0" fill="none" stroke="#A6714C" stroke-width="4" stroke-linecap="round"/>`)
        + part(-196, -104, -18, .8, tulip(C.pink, '#F3A9B9') + stem('M0 13C2 40-4 60 6 84', 4) + at(2, 52, 40, .7, leaf(46, 13)))
        + part(196, -128, 12, .72, daisy('#fff')) + part(116, -152, -14, .85, bee) },
    { // cut flowers: a wrapped bunch and the snips
      c: '#FBD9C4', art:
        fixed(at(-72, -40, -30, 1.1, spire('#F3A9B9', C.pink)) + at(70, -44, 28, 1.1, spire(C.butter, C.gold)) + at(-34, -30, -14, 1.2, fern(150)) + at(38, -30, 15, 1.15, fern(150, '#6FA37E')) + at(2, -62, 0, 1.1, spire(C.wine, C.pink, 126))
        + stem('M-60 60L-88-54M60 60L90-50M0 60L0-60M-28 60L-44-96M30 60L46-96')
        + at(-112, 6, -76, 1, leaf(66, 20)) + at(112, 8, 76, 1, leaf(66, 20))
        + at(-46, -104, 0, 1, zinnia(C.coral, C.butter, C.rust)) + at(48, -106, 0, .98, daisy('#fff')) + at(-90, -46, 0, 1.12, rose(C.pink, '#F3A9B9', C.wine)) + at(92, -44, 0, 1.12, zinnia(C.wine, C.pink, '#6E1A36')) + at(0, -58, 0, 1.28, rose(C.butter, '#F9DE8E', C.gold)) + at(-44, 2, 0, .98, daisy(C.cream, C.rust)) + at(46, 4, 0, 1.02, zinnia(C.rust, C.coral, C.wine))
        + stem('M-20 170L-32 206M-6 172L-8 212M8 172L12 210M20 170L36 202', 5)
        + `<path d="M-122-12C-70 34 62 38 122-14L38 186Q0 198-38 186Z" fill="${C.kraft}"/><path d="M-122-12C-92 16-52 26-14 24L10 190Q-20 194-38 186Z" fill="#E2BC8D"/><path d="M122-14C80 22 40 28 0 26L-22 188" fill="none" stroke="${C.kraft2}" stroke-width="2.5"/><path d="M-94 34L-32 170M88 40L34 168" stroke="${C.kraft2}" stroke-width="2" opacity=".6"/><path d="M-58 112Q0 130 60 110L56 128Q0 148-52 130Z" fill="${C.wine}"/><path d="M4 126C-34 92-54 118-40 132S-8 134 4 128C42 96 60 116 48 132S16 136 4 128Z" fill="${C.pink}"/><path d="M0 130L-22 176M8 130L30 172" stroke="${C.pink}" stroke-width="8" stroke-linecap="round"/><circle cx="4" cy="128" r="8" fill="${C.wine}"/>`)
        + part(196, 62, 24, 1, `<path d="M-6 0L-18-74Q-8-84 0-70L6 0Z" fill="${C.steel}"/><path d="M6 0L18-74Q8-84 0-70L-6 0Z" fill="${C.steel2}"/><path d="M-4-2C-34 18-36 62-22 70S0 34 4 4M4-2C34 18 36 62 22 70S0 34-4 4" fill="none" stroke="${C.rust}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><circle r="6" fill="${C.ink}"/>`)
        + part(-196, 74, -28, .8, tulip(C.coral, C.butter) + stem('M0 13C2 50-4 74 4 104', 4) + at(1, 62, -40, .8, leaf(50, 13))) + part(-206, -112, 10, .66, daff()) + part(192, -134, -12, .7, daisy(C.blush, C.wine)) },
    { // weddings + events: a dressed arch and candles
      c: '#FBDDE0', art: (() => {
        const kinds = [rose('#FFF6E4', '#FBE3D4', C.coral), leaf(60, 19), rose(C.pink, '#F3A9B9', C.wine), thistle(), leaf(60, 19, C.sage), rose(C.blush, '#FDE8E2', C.pink), daisy('#fff'), leaf(60, 19)];
        let g = '';
        for (let k = 0; k <= 26; k++) { const a = Math.PI * (1.12 - k * 1.24 / 26), x = Math.cos(a) * 128, y = -36 - Math.sin(a) * 134; g += at(x, y, 90 - a * 180 / Math.PI + (k % 2 ? 48 : -48), .95, leaf(58, 17, k % 3 ? C.leaf : C.sage)); }
        for (let k = 0; k <= 14; k++) { const a = Math.PI * (1.1 - k * 1.2 / 14), x = Math.cos(a) * 128, y = -36 - Math.sin(a) * 134; const kd = [0, 3, 2, 6, 5][k % 5]; g += at(x, y, k * 31, [.86, .8, .82, .66, .92][k % 5], kinds[kd]); }
        const candle = (x, y, h) => `<path d="M${x - 11} ${y}V${y - h}Q${x} ${y - h - 5} ${x + 11} ${y - h}V${y}Z" fill="${C.cream}"/><path d="M${x - 11} ${y - h + 3}q3 13 6 0q3 20 7 0" fill="none" stroke="#EBD9BC" stroke-width="3"/><path d="M${x} ${y - h - 3}v-8" stroke="${C.ink}" stroke-width="2"/><path d="M${x} ${y - h - 8}c-10-10-3-20 0-28c3 8 10 18 0 28Z" fill="${C.butter}"/><path d="M${x} ${y - h - 10}c-5-5-2-10 0-14c2 4 5 9 0 14Z" fill="${C.rust}"/><path d="M${x - 19} ${y}h38l-6 12h-26Z" fill="${C.gold}"/>`;
        return fixed(`<path d="M-128 172V-36C-128-108-70-164 0-164S128-108 128-36V172" fill="none" stroke="#FFFDF8" stroke-width="15" stroke-linecap="round"/><path d="M-128 172V-36C-128-108-70-164 0-164S128-108 128-36V172" fill="none" stroke="${C.gold}" stroke-width="2.500"/>` + g
          + at(-128, 162, -52, .9, leaf(58, 17)) + at(-128, 160, 48, .9, leaf(58, 17, C.sage)) + at(128, 162, 52, .9, leaf(58, 17)) + at(128, 160, -48, .9, leaf(58, 17, C.sage)) + at(-128, 156, 0, .82, rose(C.pink, '#F3A9B9', C.wine)) + at(128, 156, 0, .82, rose('#FFF6E4', '#FBE3D4', C.coral))
          + candle(-52, 168, 78) + candle(0, 172, 112) + candle(52, 168, 60)
          + at(-26, 172, -40, .5, leaf(58, 17)) + at(26, 172, 40, .5, leaf(58, 17)) + at(-26, 172, 0, .5, rose(C.blush, '#FDE8E2', C.pink)) + at(27, 172, 0, .5, thistle()));
      })()
        + part(-206, -96, -16, .9, `<g fill="none" stroke-width="7"><circle cx="-13" r="24" stroke="${C.gold}"/><circle cx="15" cy="6" r="24" stroke="${C.butter}"/></g>` + at(-13, -26, 0, .42, daisy('#fff')))
        + part(-204, 82, 14, .82, rose(C.blush, '#FDE8E2', C.pink) + at(-26, 26, -130, .7, leaf(58, 17))) + part(206, -112, 20, .8, thistle() + stem('M0 30C2 50-4 66 4 84', 3.5, C.steel2)) + part(206, 76, -10, .74, zinnia(C.pink, '#F3A9B9', C.wine)) },
    { // weekly maintenance: a watering can, pouring petals
      c: '#FBEBC0', art:
        fixed(at(-30, -62, -26, 1.05, fern(130)) + at(46, -62, 22, 1.05, fern(126, '#6FA37E')) + stem('M-20-40L-46-118M14-40L10-136M46-40L66-108') + at(-46, -118, -10, 1.05, tulip(C.rust, C.coral)) + at(10, -140, 0, 1.08, zinnia(C.pink, '#F3A9B9', C.wine)) + at(68, -108, 0, 1, daisy('#fff')) + at(-10, -74, 0, .9, zinnia(C.butter, '#F9DE8E', C.gold)) + at(38, -70, 0, .84, rose(C.coral, C.butter, C.rust)) + at(-48, -62, -66, .8, leaf(56, 17)) + at(80, -62, 64, .8, leaf(56, 17))
        + `<path d="M82-26C176-62 186 88 84 100" fill="none" stroke="${C.deep}" stroke-width="15" stroke-linecap="round"/><path d="M-60 72L-168-52L-150-68L-50 14Z" fill="${C.leaf}"/><path d="M-196-52L-150-92L-136-74L-178-32Z" fill="${C.deep}"/><path d="M-78-46H92L104 142Q8 162-88 142Z" fill="${C.leaf}"/><ellipse cx="7" cy="-46" rx="85" ry="13" fill="${C.deep}"/><path d="M-82 6Q8 22 96 6M-86 112Q8 130 102 112" fill="none" stroke="#5DA582" stroke-width="5"/>`
        + at(8, 62, 0, .86, daisy(C.cream)) + at(-40, 72, -70, .5, leaf(56, 17, '#8CC3A2')) + at(56, 72, 70, .5, leaf(56, 17, '#8CC3A2')) + at(-44, 62, 0, .46, zinnia(C.coral, C.butter, C.rust)) + at(60, 62, 0, .46, zinnia(C.pink, '#F3A9B9', C.wine)))
        + part(-196, -6, 14, 1, petal(26, 9, '#7FC1D6')) + part(-224, 34, 22, 1, petal(24, 9, C.pink)) + part(-190, 52, 8, 1, petal(28, 10, '#7FC1D6')) + part(-216, 96, 18, 1, petal(26, 9, C.coral)) + part(-178, 116, 4, 1, petal(24, 9, '#7FC1D6'))
        + part(208, -118, 12, .78, daff()) + part(158, -166, 8, .8, bee) + part(204, 118, 20, .7, oak(C.sage, C.deep)) },
    { // holiday containers: the urn, evergreens and berries
      c: '#D3E5E4', art:
        fixed([-78, -56, -34, -12, 12, 34, 56, 78].map((r, k) => at(r * .35, 4, r, 1.12, pine(k % 2 ? 150 : 128, k % 3 ? C.deep : C.leaf))).join('')
        + at(-46, -10, -50, 1.3, leaf(92, 24, C.deep, '#5DA582')) + at(46, -10, 50, 1.3, leaf(92, 24, C.deep, '#5DA582')) + at(-20, -30, -18, 1.25, leaf(92, 24, C.wood, '#E0A97C')) + at(24, -30, 20, 1.25, leaf(92, 24, C.leaf))
        + at(-58, -20, -34, 1.25, berries(104)) + at(58, -20, 34, 1.25, berries(104)) + at(0, -40, 2, 1.3, berries(112)) + at(-92, 8, -66, 1, berries(88)) + at(92, 8, 66, 1, berries(88))
        + at(-52, -12, 0, .92, rose('#fff', '#F1F3EC', C.butter)) + at(52, -10, 0, .92, rose('#fff', '#F1F3EC', C.butter)) + at(0, -30, 0, 1.1, rose('#C8313A', '#DE5A55', '#8E1F2B'))
        + at(-84, 20, -104, .9, pine(82)) + at(84, 20, 104, .9, pine(82))
        + `<path d="M-104 14Q0 34 104 14L98 34Q0 54-98 34Z" fill="#DCDED7"/><path d="M-88 38Q0 56 88 38C86 92 48 112 22 118H-22C-48 112-86 92-88 38Z" fill="${C.stone}"/><path d="M-60 52Q-52 90-26 110M-22 56Q-20 88-8 112M22 56Q20 88 8 112M60 52Q52 90 26 110" fill="none" stroke="${C.stone2}" stroke-width="4" stroke-linecap="round"/><path d="M-20 118H20L30 148H-30Z" fill="${C.stone2}"/><path d="M-54 148H54V178H-54Z" fill="#DCDED7"/><path d="M-54 168H54V178H-54Z" fill="${C.stone2}"/><path d="M0 46C-40 16-58 38-46 52S-10 54 0 48C40 16 58 38 46 52S10 54 0 48Z" fill="#C8313A"/><path d="M-3 50L-20 98L-8 92L0 100L4 52L20 96L10 92" fill="#A82531"/><circle cy="48" r="9" fill="#8E1F2B"/>`)
        + part(-200, -92, -20, .82, berries(80) + at(2, -20, 60, .6, leaf(56, 16, C.deep))) + part(202, -108, 14, .78, daff()) + part(-204, 92, 10, .8, `<path d="M0-40C26-30 28 14 0 40C-28 14-26-30 0-40Z" fill="${C.bark}"/><path d="M-19-10Q0 8 19-10M-20 6Q0 24 20 6M-14-24Q0-8 14-24M-12 22Q0 34 12 22" fill="none" stroke="#C98A5C" stroke-width="4"/>` + at(0, -40, -40, .6, pine(50)) + at(0, -40, 40, .6, pine(50))) + part(204, 78, 0, .7, ring(6, 38, 5, '#fff', 0) + ring(6, 22, 4, '#fff', 30)) },
    { // seasonal cleanup: a barrow of leaves and the rake
      c: '#F6DCC3', art:
        fixed(at(74, 30, 17, 1, `<path d="M-6-206H6V66H-6Z" fill="${C.wood}"/><path d="M-2-202V60" stroke="#C98A5C" stroke-width="3"/><g transform="translate(0 -206) rotate(180)"><path d="M0 0L-52 58M0 0L-34 66M0 0L-17 70M0 0V72M0 0L17 70M0 0L34 66M0 0L52 58" stroke="${C.leaf}" stroke-width="5.500" stroke-linecap="round" transform="translate(0 -6)"/><path d="M-33 32Q0 46 33 32" fill="none" stroke="${C.deep}" stroke-width="6" stroke-linecap="round"/></g>`)
        + [[-112, -14, -40, C.rust], [-84, -40, -14, C.butter], [-50, -30, 24, C.coral], [-26, -58, -20, C.rust], [6, -44, 18, C.gold], [32, -62, -8, C.coral], [62, -34, 32, C.butter], [92, -16, 52, C.rust], [-66, -6, -30, C.gold], [38, -14, 10, C.wine], [-8, -14, 0, C.butter]].map(([x, y, r, f]) => at(x, y + 22, r, 1.16, oak(f, 'rgba(255,255,255,.55)'))).join('')
        + at(-86, -58, 0, .84, zinnia(C.wine, C.pink, '#6E1A36')) + at(-4, -78, 0, .9, cone()) + at(60, -56, 0, .78, daisy(C.cream, C.rust)) + at(-36, -24, 0, .74, zinnia(C.coral, C.butter, C.rust)) + at(24, -22, 0, .7, daisy('#fff'))
        + `<path d="M96 66L212 24" stroke="${C.wood}" stroke-width="13" stroke-linecap="round"/><path d="M196 30L216 23" stroke="${C.ink}" stroke-width="15" stroke-linecap="round"/><path d="M66 90L92 172M40 96L-86 136" stroke="${C.steel2}" stroke-width="9" stroke-linecap="round"/><path d="M-146 6H128L76 104H-84Z" fill="${C.leaf}"/><path d="M-150 0H132V15H-150Z" fill="${C.deep}"/><path d="M-116 34H100M-98 66H84" stroke="#5DA582" stroke-width="4" stroke-linecap="round"/><circle cx="-92" cy="138" r="39" fill="${C.ink}"/><circle cx="-92" cy="138" r="27" fill="#F6DCC3"/>` + at(-92, 138, 0, .72, daisy(C.butter, C.rust)))
        + part(-204, -66, -32, .86, oak(C.coral, '#fff')) + part(-150, -152, 24, .8, oak(C.butter, C.wood)) + part(208, -106, 40, .8, oak(C.rust, '#fff')) + part(14, -178, -20, .7, oak(C.gold, '#fff')) + part(188, 136, 70, .8, oak(C.wine, C.blush)) }
  ];

  // soft blobs, two states each with the same commands so they can breathe from one to the other
  const blob = (seed, amp) => {
    const n = 8, pts = Array.from({ length: n }, (_, k) => { const a = k / n * Math.PI * 2, r = 1 + amp * Math.sin(seed * 1.7 + k * 2.1) + amp * .6 * Math.cos(seed + k * 3.7); return [Math.cos(a) * 228 * r, Math.sin(a) * 206 * r]; });
    let d = '';
    pts.forEach((p, k) => { const a = pts[(k - 1 + n) % n], b = pts[(k + 1) % n], c = pts[(k + 2) % n]; if (!k) d = `M${n1(p[0])} ${n1(p[1])}`; d += `C${n1(p[0] + (b[0] - a[0]) / 6)} ${n1(p[1] + (b[1] - a[1]) / 6)} ${n1(b[0] - (c[0] - p[0]) / 6)} ${n1(b[1] - (c[1] - p[1]) / 6)} ${n1(b[0])} ${n1(b[1])}`; });
    return d + 'Z';
  };

  // Upright phones get a list of all six names with the drawing beside the one in play
  const tall = matchMedia('(max-width:899px) and (orientation:portrait),(max-width:559px)');
  // On a phone each drawing is handed over as a flat picture: turning a picture is free for the screen,
  // turning several hundred live shapes means redrawing them every frame
  const flat = tall.matches;
  $('.sv-arts').innerHTML = SCENES.map((s, i) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-300 -270 600 540" width="600" height="540"><path class="blob" d="${blob(i + 1, .055)}" fill="${s.c}"/>${s.art}</svg>`;
    return `<div class="sv-art" style="--i:${i}">${flat ? `<img alt="" width="600" height="540" decoding="async" src="data:image/svg+xml,${encodeURIComponent(svg)}">` : svg}</div>`;
  }).join('');

  // Safari redraws an SVG picture whenever its layer changes, so phones swap each one for a plain bitmap as soon as it is ready
  if (flat) $$('.sv-art img').forEach((im) => {
    const paint = () => {
      const w = Math.round((im.clientWidth || 160) * Math.min(3, devicePixelRatio || 1)), c = document.createElement('canvas');
      c.width = w; c.height = Math.round(w * .9);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      im.replaceWith(c);
    };
    if (im.complete && im.naturalWidth) paint(); else im.addEventListener('load', paint, { once: true });
  });

  // ---------- the wheel ----------
  const wheel = $('.sv-wheel'), rows = $$('li', wheel), names = $$('button', wheel), arts = $$('.sv-art'), slides = $$('.sv-t1'), n = rows.length;
  const st = { p: 0 };
  // phones: one button for whichever service is in play
  const book = $('.sv-book');
  book.href = $('a', slides[0]).href;
  let row = 0;
  // how strongly a name shows at 0, 1, 2, 3 and 4 rows from the middle
  const INK = [1, .3, .17, .08, 0];
  const ink = (d) => { const i = Math.min(3, Math.floor(d)); return d >= 4 ? 0 : INK[i] + (INK[i + 1] - INK[i]) * (d - i); };
  const INK_TALL = [1, .36, .24, .18, .14, .12, .1];
  const inkTall = (d) => { const i = Math.min(5, Math.floor(d)); return INK_TALL[i] + (INK_TALL[i + 1] - INK_TALL[i]) * Math.min(1, d - i); };
  let bend = 0, now = 0;

  // t runs from 0 (away) to 1 (here); dir is the way it came or went
  const pose = arts.map((_, i) => ({ t: i ? 0 : 1, dir: 1 }));
  function place(i) {
    const { t, dir } = pose[i], a = arts[i];
    a.style.visibility = t > .002 ? '' : 'hidden';
    if (t <= .002) return;
    a.style.opacity = t.toFixed(3);
    // the scroll itself turns the drawing, so it never sits still while the names move
    a.style.transform = `rotate(${((i - st.p) * 26 + (1 - t) * 24 * dir).toFixed(2)}deg) scale(${(.72 + .28 * t).toFixed(4)})`;
  }
  function draw() {
    if (tall.matches) {
      // Names and drawings sit in the page and scroll with it. Only sideways movement and fading happen here:
      // anything moved up or down by script trails a thumb's scroll and shakes
      rows.forEach((li, i) => {
        // a bell curve: furthest right at the reading line, easing back to the margin either side
        const d = i - st.p, k = d * d / 5;
        li.style.transform = `translate3d(${(-bend * k / (1 + k)).toFixed(2)}px,0,0)`;
        li.style.opacity = inkTall(Math.abs(d)).toFixed(3);
      });
      arts.forEach((a, i) => {
        const d = i - st.p, t = Math.min(1, Math.max(0, 1.15 - Math.abs(d) * 1.55));
        a.style.visibility = '';
        a.style.opacity = (t * t * (3 - 2 * t)).toFixed(3);
        a.style.transform = `translate3d(0,0,0) rotate(${(d * 16).toFixed(2)}deg)`;
      });
      return;
    }
    rows.forEach((li, i) => {
      // a plain list, not a loop: nothing above the first name, nothing below the last
      const d = i - st.p;
      li.style.transform = `translate3d(${(-.17 * d * d * row).toFixed(2)}px,${(d * row).toFixed(2)}px,0)`;
      li.style.opacity = ink(Math.abs(d)).toFixed(3);
    });
    arts.forEach((_, i) => place(i));
  }
  const measure = () => { row = rows[0].offsetHeight; bend = rows[0].offsetLeft - parseFloat(getComputedStyle($('.sv-stage')).paddingLeft); draw(); };

  // idle life: only the drawing on show, and only while nothing is scrolling, so the scroll has the frame to itself
  const idle = G && !flat ? arts.map((a, i) => {
    const tl = G.timeline({ paused: true });
    tl.to($('.blob', a), { attr: { d: blob(i + 4.3, .075) }, duration: 5 + i * .4, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0);
    $$('.bob', a).forEach((b, k) => tl.to(b, { y: k % 2 ? 9 : -9, rotation: k % 2 ? 8 : -8, duration: 2.6 + (k % 4) * .55, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0));
    return tl;
  }) : [];
  let seen = false, wait = 0;
  function rest() {
    clearTimeout(wait);
    idle.forEach((tl) => tl.pause());
    if (seen && idle.length) wait = setTimeout(() => idle[now].play(), 260);
  }

  function show(i) {
    if (i === now) return;
    const dir = Math.sign(i - now), old = now;
    now = i;
    names.forEach((b, k) => (k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
    slides.forEach((s, k) => { if (k !== i && k !== old) s.classList.remove('on'); });
    slides[i].classList.add('on');
    book.href = $('a', slides[i]).href;
    if (tall.matches) { slides.forEach((s, k) => s.classList.toggle('on', k === i)); pose.forEach((o, k) => { o.t = k === i ? 1 : 0; }); return; }
    if (!G) { slides[old].classList.remove('on'); pose.forEach((o, k) => { o.t = k === i ? 1 : 0; place(k); }); return; }
    pose.forEach((o, k) => {
      if (k === i) return;
      G.killTweensOf(o);
      if (o.t > 0) { o.dir = -dir; G.to(o, { t: 0, duration: .3, ease: 'power1.out', onUpdate: place, onUpdateParams: [k] }); }
    });
    pose[i].dir = dir;
    G.to(pose[i], { t: 1, duration: .55, ease: 'power2.out', overwrite: true, onUpdate: place, onUpdateParams: [i] });
    G.to($('.sv-copy', slides[old]), { opacity: 0, duration: .14, overwrite: true, onComplete: () => { if (now !== old) slides[old].classList.remove('on'); } });
    G.fromTo($('.sv-copy', slides[i]), { opacity: 0, y: 8 * dir }, { opacity: 1, y: 0, duration: .45, ease: 'power2.out', delay: .08, overwrite: true });
  }

  // turn to a name without the scroll
  function turn(i) {
    show(i);
    if (tall.matches) { st.p = i; draw(); }
    else if (G) { rest(); G.to(st, { p: i, duration: .8, ease: 'power3.out', overwrite: true, onUpdate: draw }); }
    else { st.p = i; draw(); }
  }
  let toName = turn;
  names.forEach((b, i) => {
    b.addEventListener('click', () => toName(i));
    // the far names are too faint to see, so tabbing to one brings it to the middle
    b.addEventListener('focus', () => { if (i !== now && b.matches(':focus-visible')) toName(i); });
  });

  measure();
  let mw = innerWidth;
  addEventListener('resize', () => { if (tall.matches && innerWidth === mw) return; mw = innerWidth; measure(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);

  // ---------- phones: the list scrolls past, and the name at the reading line steps forward ----------
  {
    let aim = 0, raf = 0, last = 0, near = false, H = innerHeight, W = innerWidth;
    const line = () => H * .48;
    const first = () => wheel.getBoundingClientRect().top + row / 2;
    const frame = (t) => {
      raf = 0;
      if (!tall.matches) return;
      if (near) aim = Math.min(n - 1, Math.max(0, (line() - first()) / row));
      const gap = aim - st.p, dt = Math.min(50, last ? t - last : 16);
      last = t;
      // a short glide evens out the bursts a thumb scrolls in
      st.p = reduce || Math.abs(gap) < .002 ? aim : st.p + gap * (1 - Math.exp(-dt / 70));
      draw();
      show(Math.round(st.p));
      if (st.p !== aim) raf = requestAnimationFrame(frame); else last = 0;
    };
    const wake = () => { if (near && !raf && tall.matches) raf = requestAnimationFrame(frame); };
    addEventListener('scroll', wake, { passive: true });
    // the browser's bar sliding away also counts as a resize, so only a change of width moves the reading line
    addEventListener('resize', () => { if (innerWidth !== W) { W = innerWidth; H = innerHeight; wake(); } });
    new IntersectionObserver(([en]) => { near = en.isIntersecting; wake(); }, { rootMargin: '20% 0px' }).observe(root);
    if (tall.matches) toName = (i) => scrollTo({ top: scrollY + first() + i * row - line(), behavior: reduce ? 'auto' : 'smooth' });
  }

  if (!G) { document.documentElement.classList.remove('wheel'); return; }
  new IntersectionObserver(([en]) => { seen = en.isIntersecting; rest(); }).observe(root);

  // ---------- the scroll turns it ----------
  const ST = window.ScrollTrigger;
  if (!ST) return;
  G.registerPlugin(ST);
  G.matchMedia().add(window.FB_WHEEL, () => {
    const html = document.documentElement, held = $('.sv-stage');
    html.classList.add('wheel');
    G.killTweensOf(st);
    measure();
    // one name per step, straight from the scroll position: no resting places, no snapping and no easing of its own.
    // Any of those reads as the page sticking. The page's smooth scroll already does the gliding
    const step = () => (root.offsetHeight - held.offsetHeight) / (n - 1);
    const follow = () => {
      // the first name is still rising into place as the screen is held, and the last keeps going as it lets go
      const p = Math.min(n - .55, Math.max(-1, -root.getBoundingClientRect().top / step()));
      if (p === st.p) return;
      st.p = p;
      draw();
      show(Math.min(n - 1, Math.max(0, Math.round(p))));
      rest();
    };
    ST.create({ trigger: root, start: 'top bottom', end: 'bottom top', onUpdate: follow, onRefresh: follow });
    toName = (i) => {
      const y = scrollY + root.getBoundingClientRect().top + step() * i;
      if (window.FB_LENIS) window.FB_LENIS.scrollTo(y, { duration: .9 }); else scrollTo({ top: y, behavior: 'smooth' });
    };
    return () => { toName = turn; html.classList.remove('wheel'); st.p = now; measure(); };
  });
})();
