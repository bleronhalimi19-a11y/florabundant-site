{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NS = 'http://www.w3.org/2000/svg';
const A = window.ACK;
if (window.GEO) { A.paths = GEO.paths; A.main = GEO.main; A.mainIdx = 0; A.bounds = GEO.bounds; }
const MILE = A.S / 69.0;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const P = (lon, lat) => [(lon - A.LON0) * A.K * A.S, (A.LAT0 - lat) * A.S];
const intro = $('.intro');
const endIntro = () => { if (intro) intro.style.display = 'none'; };
const safety = setTimeout(endIntro, 7000);
// the full wordmark sequence plays once per visit, not on every page view
const seenIntro = (() => { try { return sessionStorage.getItem('fb-intro') === '1'; } catch (e) { return false; } })();
const markIntro = () => { try { sessionStorage.setItem('fb-intro', '1'); } catch (e) { /* storage can be off */ } };

// ---------- flowers ----------
const ITEMS = [
  { id: 'choice', pos: '50% 45%', g: 'Ready to send', name: "Designer's choice", latin: 'arranged by Anita', note: 'The best of the week, in a vase.', img: '04-full-arrangement.webp', c: ['#C2185B', '#F2A541', '#7E57C2'], core: '#5B3A1E' },
  { id: 'market', pos: '50% 30%', g: 'Ready to send', name: 'Market armful', latin: 'mixed, wrapped', note: 'A loose armful of the day, for your own vase.', img: '02-in-hand.webp', c: ['#F6C343', '#E57373', '#BA68C8'], core: '#6D4C2F' },
  { id: 'weekly', pos: '62% 75%', g: 'Ready to send', name: 'Weekly flowers', latin: 'homes and businesses', note: 'A fresh arrangement every week.', img: 'greenhouse-harvest.webp', c: ['#9EB79F', '#C9D6C6', '#9EB79F'], core: '#243D46', ask: true },
  { id: 'daff', pos: '50% 40%', g: 'Spring', name: 'Daffodils', latin: 'Narcissus', note: 'The first cut of the year.', img: '05-daffodil-bunch.webp', c: ['#F6C915', '#FFF3C4', '#F08A24'], core: '#E07B12' },
  { id: 'tulip', pos: '45% 62%', g: 'Spring', name: 'Tulips', latin: 'Tulipa', note: 'Doubles and parrots, after the daffodils.', img: '06-tulip-detail.webp', c: ['#C2185B', '#F4B6C2', '#F7E7A1'], core: '#8E1645' },
  { id: 'snap', pos: '42% 40%', g: 'Summer', name: 'Snapdragons', latin: 'Antirrhinum majus', note: 'Tall spires with a sweet scent.', img: 'field-bouquet.webp', c: ['#E2557A', '#F7B7C7', '#FFF1DB'], core: '#B23A5A' },
  { id: 'zinnia', pos: '55% 42%', g: 'Summer', name: 'Zinnias', latin: 'Zinnia elegans', note: 'Hot colours that last all week in a vase.', img: '03-warm-mix.webp', c: ['#F2662E', '#EE5A8F', '#F6A84A'], core: '#7A3E12' },
  { id: 'cone', pos: '55% 55%', g: 'Summer', name: 'Coneflowers', latin: 'Echinacea purpurea', note: 'Loved by bees, good in a loose bunch.', img: 'coneflowers.webp', c: ['#C06AA0', '#E7A3C8', '#D98BB8'], core: '#6B3B1F' },
  { id: 'dahlia', pos: '32% 28%', g: 'Summer', name: 'Dahlias', latin: 'Dahlia', note: 'Big layered blooms, late summer into fall.', img: '01-on-blue.webp', c: ['#B0124E', '#F3D8D0', '#E8A23A'], core: '#F2C14E' },
  { id: 'own', g: null, name: 'Your own bunch', latin: '', note: '', img: '', c: ['#E0567F', '#F9DC4A', '#F2662E'], core: '#C49A70' }
];
const byId = Object.fromEntries(ITEMS.map((i) => [i.id, i]));
const bag = {};
let dest = null;

const glyph = (i, size = 56) => {
  const petals = Array.from({ length: 6 }, (_, k) => `<ellipse cx="28" cy="15" rx="7" ry="11" fill="${i.c[k % 3]}" transform="rotate(${k * 60} 28 28)"/>`).join('');
  return `<svg class="sym" width="${size}" height="${size}" viewBox="0 0 56 56" aria-hidden="true">${petals}<circle cx="28" cy="28" r="7" fill="${i.core}"/></svg>`;
};

// ---------- chart ----------
const svg = $('.chart');
const el = (tag, attrs, parent) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); parent && parent.appendChild(n); return n; };
function drawIsland(root, opts = {}) {
  A.paths.forEach((d, i) => {
    if (opts.shoal) el('path', { d, class: 'sh', fill: '#F9D3BE', stroke: '#F9D3BE', 'stroke-width': 14, 'stroke-linejoin': 'round' }, opts.shoal);
    el('path', { d, class: 'ld', fill: '#FFFFFF' }, opts.land || root);
    el('path', { d, class: 'cs', fill: 'none', stroke: '#243D46', 'stroke-width': opts.sw || 1.6, 'stroke-linejoin': 'round' }, opts.coast || root);
  });
}
drawIsland(svg, { shoal: $('.shoal', svg), land: $('.land', svg), coast: $('.coast', svg) });

// graticule with real latitude and longitude
const grat = $('.grat', svg);
[[41.25, "41°15′ N"], [41 + 20 / 60, "41°20′ N"]].forEach(([lat, t]) => { const y = P(-70, lat)[1]; el('line', { x1: -1400, x2: 2600, y1: y, y2: y }, grat); el('text', { x: 1232, y: y - 8, 'text-anchor': 'end' }, grat).textContent = t; });
[[-70.25, "70°15′ W"], [-(70 + 10 / 60), "70°10′ W"], [-(70 + 5 / 60), "70°05′ W"], [-70, "70°00′ W"]].forEach(([lon, t]) => { const x = P(lon, 41.3)[0]; el('line', { x1: x, x2: x, y1: -900, y2: 1700 }, grat); el('text', { x: x + 8, y: 74 }, grat).textContent = t; });

// labels
const labels = $('.labels', svg);
const lbl = (x, y, t, cls, anchor = 'start') => { const n = el('text', { x, y, class: cls, 'text-anchor': anchor }, labels); n.textContent = t; return n; };
lbl(640, 132, 'Nantucket Sound', 'lbl-water', 'middle');
lbl(640, 790, 'Atlantic Ocean', 'lbl-water', 'middle');
const isleAt = (i) => { const n = $$('.ld', svg)[i]; if (!n) return null; const b = n.getBBox(); return { x: b.x + b.width / 2, y: b.y }; };
[[1, 'Tuckernuck'], [2, 'Muskeget']].forEach(([i, t]) => { const c = isleAt(i); if (c) lbl(c.x, c.y - 12, t, 'lbl-isle', 'middle'); });
const off = { n: [0, -12, 'middle'], s: [0, 26, 'middle'], w: [-12, 6, 'end'], e: [12, 6, 'start'] };
A.places.filter((p) => p.name !== 'Cisco').forEach((p) => { el('circle', { cx: p.x, cy: p.y, r: 3.5, class: 'dot-place' }, labels); const o = off[p.side]; lbl(p.x + o[0], p.y + o[1], p.name, 'lbl-land', o[2]); });

// compass rose, scale bar
const rose = $('.rose', svg);
el('circle', { r: 64, fill: 'none', stroke: '#F09366', 'stroke-width': 1.2 }, rose);
el('circle', { r: 50, fill: 'none', stroke: '#F09366', 'stroke-width': 0.8 }, rose);
for (let k = 0; k < 72; k++) { const a = k * 5 * Math.PI / 180, r1 = k % 6 === 0 ? 44 : 47; el('line', { x1: Math.sin(a) * r1, y1: -Math.cos(a) * r1, x2: Math.sin(a) * 50, y2: -Math.cos(a) * 50, stroke: '#F09366', 'stroke-width': 0.8 }, rose); }
el('path', { d: 'M0 -60 L9 0 L0 60 L-9 0 Z', fill: 'none', stroke: '#F09366', 'stroke-width': 1.2 }, rose);
el('path', { d: 'M0 -60 L9 0 L-9 0 Z', fill: '#F09366' }, rose);
el('path', { d: 'M-60 0 L0 7 L60 0 L0 -7 Z', fill: 'none', stroke: '#F09366', 'stroke-width': 1 }, rose);
const nT = el('text', { y: -72, 'text-anchor': 'middle', fill: '#243D46', 'font-size': 18, 'font-weight': 500 }, rose); nT.textContent = 'N';
const scale = $('.scale', svg);
scale.setAttribute('transform', 'translate(930 730)');
for (let m = 0; m < 3; m++) el('rect', { x: m * MILE, y: 0, width: MILE, height: 7, fill: m % 2 ? '#FFFFFF' : '#243D46', stroke: '#243D46', 'stroke-width': 1 }, scale);
[0, 1, 2, 3].forEach((m) => { const t = el('text', { x: m * MILE, y: 26, 'text-anchor': 'middle', fill: '#243D46', 'font-size': 13 }, scale); t.textContent = m === 3 ? '3 miles' : m; });

// the field
const fp = $('.field-pin', svg);
fp.setAttribute('transform', `translate(${A.field.x} ${A.field.y})`);
el('circle', { r: 26, class: 'pulse', fill: 'none', stroke: '#F09366', 'stroke-width': 2, opacity: 0 }, fp);
el('path', { d: 'M0 0 C-6 -14 -21 -23 -21 -38 A21 21 0 1 1 21 -38 C21 -23 6 -14 0 0Z', fill: '#F09366', stroke: '#243D46', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, fp);
el('circle', { cy: -38, r: 8, fill: '#FFFFFF', stroke: '#243D46', 'stroke-width': 2 }, fp);
const ft = el('text', { x: 0, y: 46, class: 'lbl-field', 'text-anchor': 'middle' }, fp); ft.textContent = 'Our field';
const fs = el('text', { x: 0, y: 66, 'text-anchor': 'middle', fill: '#243D46', 'font-size': 13 }, fp); fs.textContent = 'near Cisco, approximate';

// ---------- roads, camera, destination ----------
const main = A.main;
const inside = (x, y) => { let c = false; for (let i = 0, j = main.length - 1; i < main.length; j = i++) { const [xi, yi] = main[i], [xj, yj] = main[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
const nearest = (x, y) => A.places.reduce((b, p) => { const d = Math.hypot(p.x - x, p.y - y); return d < b.d ? { p, d } : b; }, { p: null, d: 1e9 }).p;
const G = window.GEO, RN = G.rnodes;
// The road graph and the drawn road network are only wanted once someone asks for a
// route, so the home page does not pay for 9,000 edges it may never use.
let adj = null, inBig = null, startNode = -1, roadsReady = false;
const roadsG = el('g', { class: 'roads' }); $('.labels', svg).before(roadsG);
const roadD = (major) => G.redges.filter((e) => e[4] === major).map((e) => { const c = e[3]; let d = `M${c[0]} ${c[1]}`; for (let k = 2; k < c.length; k += 2) d += `L${c[k]} ${c[k + 1]}`; return d; }).join('');
function prepRoads() {
  if (roadsReady) return;
  roadsReady = true;
  adj = RN.map(() => []);
  G.redges.forEach((e, i) => { adj[e[0]].push([e[1], e[2], i]); adj[e[1]].push([e[0], e[2], i]); });
  inBig = new Uint8Array(RN.length); G.big.forEach((n) => (inBig[n] = 1));
  // the island's real roads, drawn faintly (MassGIS road centrelines)
  el('path', { d: roadD(0), fill: 'none', stroke: '#243D46', 'stroke-opacity': 0.16, 'stroke-width': 1.1, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, roadsG);
  el('path', { d: roadD(1), fill: 'none', stroke: '#243D46', 'stroke-opacity': 0.34, 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, roadsG);
  startNode = nearestNode(A.field.x, A.field.y);
}
function nearestNode(x, y) { let b = -1, bd = 1e12; for (let i = 0; i < RN.length; i++) { if (!inBig[i]) continue; const d = (RN[i][0] - x) ** 2 + (RN[i][1] - y) ** 2; if (d < bd) { bd = d; b = i; } } return b; }
function shortest(from, to) {
  const n = RN.length, dist = new Float64Array(n).fill(Infinity), prev = new Int32Array(n).fill(-1), pe = new Int32Array(n).fill(-1), heap = [[0, from]];
  dist[from] = 0;
  while (heap.length) {
    let top = heap[0], last = heap.pop();
    if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[i], heap[m]] = [heap[m], heap[i]]; i = m; } }
    const [d, u] = top; if (d > dist[u]) continue; if (u === to) break;
    for (const [v, w, ei] of adj[u]) { const nd = d + w; if (nd < dist[v]) { dist[v] = nd; prev[v] = u; pe[v] = ei; heap.push([nd, v]); let i = heap.length - 1; while (i > 0) { const pa = (i - 1) >> 1; if (heap[pa][0] <= heap[i][0]) break; [heap[pa], heap[i]] = [heap[i], heap[pa]]; i = pa; } } }
  }
  const pts = []; let v = to;
  while (v !== from && prev[v] >= 0) {
    const e = G.redges[pe[v]], c = e[3], seg = []; for (let k = 0; k < c.length; k += 2) seg.push([c[k], c[k + 1]]);
    if (e[0] === v) seg.reverse();
    pts.unshift(...seg.slice(1)); v = prev[v];
  }
  pts.unshift(RN[from].slice());
  return pts;
}
function roadTo(x, y) {
  prepRoads();
  const pts = [[A.field.x, A.field.y]].concat(shortest(startNode, nearestNode(x, y)));
  const last = pts[pts.length - 1];
  if (Math.hypot(last[0] - x, last[1] - y) > 1) pts.push([+x.toFixed(1), +y.toFixed(1)]);
  return pts;
}
const lineD = (pts) => 'M' + pts.map((p) => p[0] + ' ' + p[1]).join('L');

// camera: keep the frame's aspect and leave room for the headline on wide screens
const ISL = { x: A.bounds[0], y: A.bounds[2], w: A.bounds[1] - A.bounds[0], h: A.bounds[3] - A.bounds[2] };
const ratio = () => { const r = svg.getBoundingClientRect(); return r.width && r.height > 40 ? r.width / r.height : (desk() ? 1.6 : 10 / 9); };
function viewFor(b, pad = 40) {
  const R = ratio(), u = [0.04, 0.96, 0.06, 0.94];
  const W = Math.max((b.w + 2 * pad) / (u[1] - u[0]), (b.h + 2 * pad) * R / (u[3] - u[2])), H = W / R;
  const cx = b.x + b.w / 2, cy = b.y + b.h / 2;
  return [cx - W * (u[0] + u[1]) / 2, cy - H * (u[2] + u[3]) / 2, W, H].map((n) => +n.toFixed(1));
}
const fieldBox = () => (desk() ? { x: A.field.x - 300, y: A.field.y - 200, w: 600, h: 400 } : { x: A.field.x - 190, y: A.field.y - 200, w: 380, h: 400 });
const bboxOf = (pts) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) }; };
function camera(vb, dur = 1.2, ease = 'power3.inOut') {
  if (!window.gsap || reduce || !dur) { svg.setAttribute('viewBox', vb.join(' ')); return null; }
  return gsap.to(svg, { attr: { viewBox: vb.join(' ') }, duration: dur, ease, overwrite: 'auto' });
}
const readMain = $('.dr-main'), readSub = $('.dr-sub');
function say(main, sub) { readMain.textContent = main; readSub.textContent = sub || ''; }
let lastRoute = '';
let tripTl = null;
function setDest(x, y, name, addr, opt = {}) {
  const near = name ? A.places.find((p) => p.name === name) : nearest(x, y);
  const pts = roadTo(x, y);
  const d = lineD(pts);
  lastRoute = d;
  const tmp = el('path', { d }, svg); const L = tmp.getTotalLength(); tmp.remove();
  const miles = L / MILE;
  dest = { x, y, name: addr ? addr.label : near ? near.name : 'Nantucket', miles };
  const dist = `About ${miles < 1.2 ? 'a mile' : miles.toFixed(1) + ' miles'} by road from the field.`;
  const msg = addr ? [`To ${addr.label}.`, `${addr.note ? addr.note + ' ' : ''}${dist}`] : [name ? `To ${name}.` : `Near ${dest.name}.`, `${dist} Tap anywhere else on the island to change it.`];
  const trip = $('.trip', svg), mask = $('.trip-mask', svg), mk = $('.dest', svg), car = $('.car', svg);
  $$('.trip path').forEach((pth) => pth.setAttribute('d', d)); mask.setAttribute('d', d);
  mk.setAttribute('transform', `translate(${x} ${y})`);
  sync();
  if (!window.gsap || reduce) { mk.setAttribute('opacity', 1); mask.style.strokeDasharray = 'none'; camera(viewFor(bboxOf(pts.concat([[A.field.x, A.field.y]])), 90), 0); say(...msg); opt.onStart && opt.onStart(); opt.onDone && opt.onDone(); return; }
  tripTl && tripTl.kill();
  const dur = Math.max(3.2, Math.min(4.6, 2.4 + L / 520));
  say(addr ? `On the way to ${addr.label}…` : name ? `On the way to ${name}…` : 'On the way…', '');
  tripTl = gsap.timeline()
    .set(mk, { opacity: 0 })
    .set(mask, { strokeDasharray: L + 2, strokeDashoffset: L + 2 })
    .add(camera(viewFor(bboxOf(pts.concat([[A.field.x, A.field.y]])), 90), 1.4))
    .add(() => opt.onStart && opt.onStart(), '<0.4')
    .set(car, { opacity: 1 }, '-=0.25')
    .to(mask, { strokeDashoffset: 0, duration: dur, ease: 'power1.inOut' }, '<')
    .fromTo(car, { motionPath: { path: d, start: 0, end: 0 } }, { motionPath: { path: d, start: 0, end: 1 }, duration: dur, ease: 'power1.inOut' }, '<')
    .set(mk, { opacity: 1 })
    .fromTo($('.dest-in', svg), { scale: 0, transformOrigin: '0px 0px' }, { scale: 1, duration: 0.7, ease: 'back.out(2.6)' })
    .to(car, { opacity: 0, duration: 0.3 }, '<')
    .add(() => { say(...msg); opt.onDone && opt.onDone(); }, '<');
  return tripTl;
}
function tap(clientX, clientY) {
  const pt = svg.createSVGPoint(); pt.x = clientX; pt.y = clientY;
  const p = pt.matrixTransform(svg.getScreenCTM().inverse());
  if (inside(p.x, p.y)) return setDest(p.x, p.y);
  const isle = $$('.ld', svg).some((n, i) => i !== A.mainIdx && n.isPointInFill && n.isPointInFill(Object.assign(svg.createSVGPoint(), { x: p.x, y: p.y })));
  say(isle ? 'We deliver on Nantucket itself.' : "That's water.", 'Tap a spot on the island.');
  if (window.gsap && !reduce) gsap.fromTo('.dest-read', { x: -6 }, { x: 0, duration: 0.5, ease: 'elastic.out(1,0.3)' });
}
svg.addEventListener('click', (e) => tap(e.clientX, e.clientY));
// typed address: real Nantucket addresses from the MassGIS 9-1-1 address points, searched in the page
const ABBR = { st: 'street', rd: 'road', ave: 'avenue', av: 'avenue', ln: 'lane', dr: 'drive', ct: 'court', cir: 'circle', pl: 'place', ter: 'terrace', hwy: 'highway', wy: 'way', n: 'north', s: 'south', e: 'east', w: 'west', so: 'south', no: 'north', sconset: 'siasconset', mt: 'mount' };
const DROP = new Set(['nantucket', 'ma', 'mass', 'massachusetts', '02554', '02564', '02584', 'usa', 'us', 'unit', 'apt', 'suite']);
const norm = (t) => t.toLowerCase().replace(/[’'`.]/g, '').replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean).map((w) => ABBR[w] || w).filter((w) => !DROP.has(w)).join(' ');
// the island's address list is 250 kB, so it is fetched after the page is idle
// rather than blocking the first view. Nothing can reach it before step 2.
let AD = { streets: [], a: [] }, SN = [], byStreet = [], addrReady = false, addrPending = null;
function indexAddresses() {
  AD = window.ADDR || { streets: [], a: [] };
  SN = AD.streets.map((n) => norm(n));
  byStreet = AD.streets.map(() => []);
  AD.a.forEach((r, i) => byStreet[r[0]].push(i));
  byStreet.forEach((list) => list.sort((i, j) => parseInt(AD.a[i][1]) - parseInt(AD.a[j][1]) || AD.a[i][1].localeCompare(AD.a[j][1])));
  addrReady = true;
}
function loadAddresses() {
  if (addrReady) return Promise.resolve();
  if (addrPending) return addrPending;
  addrPending = new Promise((done) => {
    const tag = document.createElement('script');
    tag.src = 'js/addresses.js';
    tag.onload = () => { indexAddresses(); done(); };
    tag.onerror = () => { addrReady = true; done(); };
    document.head.appendChild(tag);
  });
  return addrPending;
}
if (window.ADDR) indexAddresses();
else addEventListener('load', () => (window.requestIdleCallback || ((f) => setTimeout(f, 1200)))(loadAddresses), { once: true });
const label = (i) => `${AD.a[i][1]} ${AD.streets[AD.a[i][0]]}`;
function parse(q) { const t = norm(q); const m = t.match(/^(\d+[a-z]?)\b\s*(.*)$/); return m ? { num: m[1], st: m[2] } : { num: '', st: t }; }
function streetsFor(st) {
  if (st.length < 2) return [];
  const hits = [];
  SN.forEach((n, i) => { const at = n.startsWith(st) ? 0 : n.includes(' ' + st) ? 1 : st.startsWith(n) ? 2 : -1; if (at >= 0) hits.push([at, n.length, i]); });
  return hits.sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((h) => h[2]);
}
function suggest(q) {
  const { num, st } = parse(q); const ss = streetsFor(st).slice(0, 8); const out = [];
  ss.forEach((si) => { byStreet[si].forEach((i) => { if (out.length < 40 && (!num || AD.a[i][1].toLowerCase().startsWith(num))) out.push(i); }); });
  if (num) out.sort((i, j) => (AD.a[i][1].toLowerCase() === num ? 0 : 1) - (AD.a[j][1].toLowerCase() === num ? 0 : 1));
  return out.slice(0, 6);
}
function resolve(q) {
  const { num, st } = parse(q); const ss = streetsFor(st);
  if (!ss.length) return null;
  const si = ss[0], list = byStreet[si];
  if (!list.length) return null;
  if (!num) return { i: list[0], note: `Showing the first address on ${AD.streets[si]}. Add a house number for the exact spot.` };
  const exact = list.find((i) => AD.a[i][1].toLowerCase() === num);
  if (exact !== undefined) return { i: exact, note: '' };
  const n = parseInt(num); const close = list.reduce((b, i) => (Math.abs(parseInt(AD.a[i][1]) - n) < Math.abs(parseInt(AD.a[b][1]) - n) ? i : b), list[0]);
  return { i: close, note: `No. ${num} isn't in the island's address list, so this is the closest: ${label(close)}.` };
}
const inp = $('#addr-in'), box = $('#addr-list');
let opts = [], active = -1;
function renderList() {
  box.innerHTML = opts.map((i, k) => `<li role="option" id="ao-${k}" aria-selected="${k === active}" data-k="${k}">${label(i)}</li>`).join('');
  const open = opts.length > 0 && document.activeElement === inp;
  box.hidden = !open; inp.setAttribute('aria-expanded', open ? 'true' : 'false');
  inp.setAttribute('aria-activedescendant', active >= 0 ? 'ao-' + active : '');
}
inp.addEventListener('input', () => loadAddresses().then(() => { opts = suggest(inp.value); active = -1; renderList(); }));
inp.addEventListener('focus', () => loadAddresses().then(() => { if (inp.value) { opts = suggest(inp.value); renderList(); } }));
inp.addEventListener('blur', () => setTimeout(() => { box.hidden = true; inp.setAttribute('aria-expanded', 'false'); }, 150));
inp.addEventListener('keydown', (e) => {
  if (box.hidden || !opts.length) return;
  if (e.key === 'ArrowDown') { active = (active + 1) % opts.length; renderList(); e.preventDefault(); }
  else if (e.key === 'ArrowUp') { active = (active - 1 + opts.length) % opts.length; renderList(); e.preventDefault(); }
  else if (e.key === 'Escape') { box.hidden = true; inp.setAttribute('aria-expanded', 'false'); }
  else if (e.key === 'Enter' && active >= 0) { e.preventDefault(); go(opts[active], ''); }
});
box.addEventListener('mousedown', (e) => e.preventDefault());
box.addEventListener('click', (e) => { const li = e.target.closest('li'); if (li) go(opts[+li.dataset.k], ''); });
function go(i, note) {
  const r = AD.a[i], lab = label(i);
  inp.value = lab; opts = []; box.hidden = true; inp.setAttribute('aria-expanded', 'false'); inp.blur();
  $('.dl-err').textContent = '';
  form.elements.addr.value = lab + ', Nantucket';
  deliverTo(r[2], r[3], { label: lab, note });
}
// ---------- the delivery card: thank you, tick, then the island and the route ----------
const card = $('.dl-card'), ask = $('.dl-ask'), done = $('.dl-done'), mapBox = $('.dl-map'), foot = $('.dl-foot');
let seq = null;
function prepIsland() {
  svg.setAttribute('viewBox', viewFor(ISL, 30).join(' '));
  if (!window.gsap || reduce) return;
  $$('.coast .cs', svg).forEach((p) => { const L = p.getTotalLength(); gsap.set(p, { strokeDasharray: L, strokeDashoffset: L }); });
  gsap.set(['.land', '.shoal', '.grat', '.labels', '.roads', '.scale', '.nfn', '.whole', '.field-pin'], { opacity: 0 });
  gsap.set('.rose', { opacity: 0, rotate: -120, transformOrigin: '50% 50%' });
  gsap.set($('.dest', svg), { opacity: 0 });
  gsap.set($('.trip-mask', svg), { strokeDasharray: 99999, strokeDashoffset: 99999 });
}
// step 2 only confirms the address; the route itself plays after the request is sent
let pending = null;
function computeDest(x, y, addr) {
  const d = lineD(roadTo(x, y));
  lastRoute = d;
  const tmp = el('path', { d }, svg); const L = tmp.getTotalLength(); tmp.remove();
  dest = { x, y, name: addr.label, miles: L / MILE };
  pending = { x, y, addr };
}
function deliverTo(x, y, addr) {
  seq && seq.kill(); tripTl && tripTl.kill();
  computeDest(x, y, addr);
  const m = dest.miles < 1.2 ? 'about a mile' : `about ${dest.miles.toFixed(1)} miles`;
  $('.dl-msg').textContent = `We deliver to ${addr.label}, ${m} by road from our field. You'll see it on its way once you send.`;
  const showFoot = () => { foot.hidden = false; window.gsap && !reduce && gsap.fromTo(foot, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6 }); };
  if (!window.gsap || reduce) { ask.hidden = true; done.hidden = false; showFoot(); $('.dl-thanks').focus(); return; }
  seq = gsap.timeline();
  seq.to(ask, { height: 0, opacity: 0, duration: 0.45, ease: 'power2.inOut', onComplete: () => { ask.hidden = true; gsap.set(ask, { clearProps: 'height,opacity' }); } })
    .add(() => { done.hidden = false; $('.dl-thanks').focus({ preventScroll: true }); })
    .fromTo(done, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 })
    .fromTo('.tick-c', { strokeDasharray: 183, strokeDashoffset: 183 }, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.out' }, '<')
    .fromTo('.tick-p', { strokeDasharray: 42, strokeDashoffset: 42 }, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }, '-=0.1')
    .fromTo('.tick', { scale: 0.7, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.7, ease: 'back.out(3)' }, '<-0.3')
    .add(showFoot, '-=0.2');
}
// after "Send request": the island appears and the flowers set off from the field to the address
function playRoute(host) {
  if (!pending) return;
  const { x, y, addr } = pending;
  seq && seq.kill(); tripTl && tripTl.kill();
  host.appendChild(mapBox);
  mapBox.hidden = false; prepIsland();
  if (!window.gsap || reduce) { svg.setAttribute('viewBox', viewFor(fieldBox(), 0).join(' ')); setDest(x, y, null, addr); return; }
  const h = mapBox.offsetHeight, coast = $$('.coast .cs', svg), fv = viewFor(fieldBox(), 0);
  seq = gsap.timeline({ delay: 0.5 })
    .fromTo(mapBox, { height: 0 }, { height: h, duration: 0.8, ease: 'power3.inOut', clearProps: 'height' })
    .fromTo(svg, { scale: 0.9, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 0.9, ease: 'back.out(1.5)' }, '<0.2')
    .to(coast, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', stagger: 0.08 }, '<0.1')
    .to(['.shoal', '.land', '.grat'], { opacity: 1, duration: 0.6, stagger: 0.08 }, '<0.6')
    .to(['.roads', '.labels', '.scale', '.nfn', '.whole'], { opacity: 1, duration: 0.5 }, '<0.3')
    .to('.rose', { opacity: 1, rotate: 0, duration: 1.1, ease: 'expo.out' }, '<')
    .add(camera(fv, 1.5, 'power3.inOut'), '+=0.2')
    .fromTo('.field-pin', { opacity: 0, scale: 0, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(2.4)' }, '-=0.6')
    .fromTo('.pulse', { attr: { r: 26 }, opacity: 0.9 }, { attr: { r: 70 }, opacity: 0, duration: 1.4, ease: 'power2.out' }, '-=0.3')
    .add(() => setDest(x, y, null, addr), '-=0.6');
}
function resetCard() {
  seq && seq.kill(); tripTl && tripTl.kill();
  if (mapBox.parentElement !== card) card.insertBefore(mapBox, foot);
  pending = null; dest = null;
  done.hidden = true; mapBox.hidden = true; foot.hidden = true; ask.hidden = false;
  if (window.gsap) gsap.set([ask, done, foot], { clearProps: 'all' });
  inp.value = ''; $('.dl-err').textContent = '';
  if (window.gsap && !reduce) gsap.fromTo(ask, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5 });
  inp.focus();
}
$('.dl-change').addEventListener('click', resetCard);
function checkAddr() {
  const q = inp.value.trim();
  if (!q) { inp.focus(); return; }
  if (!addrReady) { $('.dl-err').textContent = 'Looking up the island address list\u2026'; loadAddresses().then(checkAddr); return; }
  const hit = resolve(q);
  if (!hit) { $('.dl-err').textContent = "We couldn't find that address on Nantucket. Check the street name and number. We deliver on the island only."; if (window.gsap && !reduce) gsap.fromTo('.addr', { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1,0.3)' }); return; }
  go(hit.i, hit.note);
}
$('.addr-go').addEventListener('click', checkAddr);
// Enter in the address box checks it (it sits inside the basket's own form)
inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (box.hidden || active < 0)) { e.preventDefault(); checkAddr(); } });
$('.whole').addEventListener('click', () => camera(viewFor(ISL, 30), 1.2));

// ---------- the cut list: what Anita cut, set as a list, one plate at a time ----------
const grid = $('.mn-grid');
const listed = ITEMS.filter((i) => i.g);
const plate = { img: $('.cut-img'), season: $('.cut-season'), name: $('.cut-name') };
grid.innerHTML = listed.map((i, k) => `<li class="mn-card" data-id="${i.id}" data-g="${i.g}">
  <h3 class="mn-h"><span class="mn-row" data-pick="${i.id}">
    <span class="mn-idx">${String(k + 1).padStart(2, '0')}</span>
    <span class="mn-name">${i.name}</span>
    <span class="mn-latin">${i.latin}</span>
  </span></h3>
  <p class="mn-note"><span>${i.note}</span></p>
  <div class="mn-foot">${i.ask ? `<span class="lg-price">Weekly</span><a class="lg-ask" href="mailto:hello@florabundantnantucket.com?subject=Weekly%20flowers">Ask</a>` : `<span class="lg-price">$ —</span><button type="button" class="lg-add" data-id="${i.id}">Add</button>`}</div>
</li>`).join('');

// one row at a time is "open": its name inks in, its note opens, its photograph
// takes the plate. Driven by scroll so it works on a phone and with a keyboard.
let activeId = null;
function setActive(id) {
  const it = byId[id];
  if (!it || !it.img || id === activeId) return;
  activeId = id;
  $$('.mn-card').forEach((c) => c.classList.toggle('on', c.dataset.id === id));
  if (!plate.img) return;
  plate.img.style.objectPosition = it.pos || '50% 50%';
  fadeSwap(plate.img, 'img/' + it.img, '');
  if (plate.season) plate.season.textContent = it.g;
  if (plate.name) plate.name.textContent = it.name;
}
const openFirst = () => { const c = $$('.mn-card').find((x) => !x.hidden); if (c) setActive(c.dataset.id); };
{
  // Which row inks in. On a wide screen the photograph sits beside the list, so
  // the reading band is the middle of the window. On a phone the photograph is
  // stuck across the top, and a middle band picks rows that are hidden behind
  // it: there, the band sits just under the photograph and watches the names.
  const narrow = matchMedia('(max-width: 899px)');
  let watch = null, built = '';
  const aim = () => {
    const fig = $('.cut-plate');
    const under = !!fig && narrow.matches && getComputedStyle(fig).position === 'sticky';
    let margin = '-45% 0px -45% 0px';
    if (under) {
      const top = Math.round(parseFloat(getComputedStyle(fig).top) + fig.offsetHeight) + 24;
      const tall = Math.max(120, Math.min(220, innerHeight - top - 64));
      margin = `${-top}px 0px ${-Math.max(0, innerHeight - top - tall)}px 0px`;
    }
    if (margin === built) return;
    built = margin;
    if (watch) watch.disconnect();
    const band = new Set();
    const targets = $$(under ? '.mn-name' : '.mn-card');
    watch = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? band.add(e.target) : band.delete(e.target)));
      const hit = targets.find((el) => band.has(el) && !el.closest('.mn-card').hidden);
      if (hit) setActive(hit.closest('.mn-card').dataset.id);
    }, { rootMargin: margin });
    targets.forEach((el) => watch.observe(el));
  };
  aim();
  addEventListener('load', aim);
  addEventListener('resize', aim);
}
const pointer = matchMedia('(hover:hover) and (pointer:fine)');
grid.addEventListener('mouseover', (e) => { const r = e.target.closest('.mn-row'); if (r && pointer.matches) setActive(r.dataset.pick); });
grid.addEventListener('focusin', (e) => { const c = e.target.closest('.mn-card'); if (c) setActive(c.dataset.id); });
grid.addEventListener('click', (e) => {
  const row = e.target.closest('.mn-row');
  if (row) { setActive(row.dataset.pick); return; }
  const b = e.target.closest('.lg-add'); if (!b) return;
  const it = byId[b.dataset.id];
  setActive(b.dataset.id);
  bag[b.dataset.id] = Math.min(9, (bag[b.dataset.id] || 0) + 1);
  if (window.gsap && !reduce && plate.img) {
    gsap.fromTo(b, { scale: 0.94 }, { scale: 1, duration: 0.5, ease: 'elastic.out(1,0.4)' });
    flyToBasket('img/' + it.img.replace('.webp', '-760.webp'), plate.img.getBoundingClientRect(), it.pos, () => sync(true));
  } else sync(true);
});
openFirst();

// a copy of the flower's photo arcs up into the basket, then the basket bounces and the count ticks up
function flyToBasket(src, from, pos, done) {
  const basket = $('.tk-btn');
  const to = basket.getBoundingClientRect();
  if (!from || !from.width || !to.width) { done(); return; }
  const size = Math.min(from.width, from.height, 120);
  const fly = document.createElement('img');
  fly.src = src; fly.alt = ''; fly.className = 'fly-flower';
  fly.style.width = fly.style.height = size + 'px';
  fly.style.objectPosition = pos || '50% 50%';
  document.body.appendChild(fly);
  const x0 = from.left + from.width / 2 - size / 2, y0 = from.top + from.height / 2 - size / 2;
  const x1 = to.left + to.width / 2 - size / 2, y1 = to.top + to.height / 2 - size / 2;
  const peak = Math.min(y0, y1) - Math.max(80, Math.abs(y0 - y1) * 0.25);
  gsap.set(fly, { x: x0, y: y0, scale: 1, opacity: 0 });
  gsap.timeline({ onComplete: () => fly.remove() })
    .to(fly, { opacity: 1, scale: 0.86, duration: 0.18, ease: 'power2.out' })
    .to(fly, { duration: 0.9, ease: 'power2.inOut', motionPath: { path: [{ x: x0, y: y0 }, { x: (x0 + x1) / 2, y: peak }, { x: x1, y: y1 }], curviness: 1.2 }, scale: 24 / size, rotation: 200 })
    .to(fly, { opacity: 0, duration: 0.12 }, '-=0.08')
    .add(() => {
      done();
      gsap.fromTo(basket, { scale: 1, rotation: 0 }, { keyframes: [{ scale: 1.22, rotation: -12, duration: 0.14 }, { scale: 0.94, rotation: 8, duration: 0.14 }, { scale: 1, rotation: 0, duration: 0.5, ease: 'elastic.out(1,0.35)' }] });
      gsap.fromTo($('.tk-count', basket), { scale: 0.2 }, { scale: 1, duration: 0.6, ease: 'back.out(3)' });
    }, '-=0.1');
}
let filterTl = null;
$('.mn-tabs').addEventListener('click', (e) => {
  const t = e.target.closest('button[data-f]'); if (!t || t.getAttribute('aria-pressed') === 'true') return;
  $$('.mn-tabs button').forEach((x) => x.setAttribute('aria-pressed', String(x === t)));
  const f = t.dataset.f, cards = $$('.mn-card');
  const show = (c) => f === 'all' || c.dataset.g === f;
  if (!window.gsap || reduce) { cards.forEach((c) => (c.hidden = !show(c))); activeId = null; openFirst(); return; }
  if (filterTl) filterTl.progress(1).kill();
  const out = cards.filter((c) => !c.hidden);
  // hold the grid's height while the cards swap, so the page below doesn't jump
  grid.style.minHeight = grid.offsetHeight + 'px';
  filterTl = gsap.timeline()
    .to(out, { opacity: 0, y: -10, scale: 0.98, duration: 0.28, ease: 'power2.in', stagger: 0.02 })
    .add(() => {
      cards.forEach((c) => (c.hidden = !show(c)));
      grid.style.minHeight = '';
      const inn = cards.filter((c) => !c.hidden);
      activeId = null; openFirst();
      gsap.fromTo(inn, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.65, ease: 'expo.out', stagger: 0.05, overwrite: true, onComplete: () => window.ScrollTrigger && ScrollTrigger.refresh() });
    });
});

// ---------- "or build your own": the wrap fills itself while it's on screen ----------
const ownWrap = window.BUNCH && BUNCH.mount($('.own-wrap'));
const DEMO = ['tulip', 'zinnia', 'snap', 'daff', 'dahlia', 'cone', 'tulip', 'zinnia', 'dahlia'];
let demoT = null, demoK = 0;
function demoStep() {
  if (demoK < DEMO.length) { ownWrap.add(DEMO[demoK++]); demoT = setTimeout(demoStep, 650); }
  else { demoT = setTimeout(() => { ownWrap.clear(); demoK = 0; demoT = setTimeout(demoStep, 900); }, 2600); }
}
if (ownWrap) {
  if (reduce) DEMO.slice(0, 7).forEach((id) => ownWrap.add(id, false));
  else new IntersectionObserver(([en]) => { if (en.isIntersecting && !demoT) demoStep(); else if (!en.isIntersecting && demoT) { clearTimeout(demoT); demoT = null; } }, { threshold: 0.35 }).observe($('.own'));
}

// a bunch built on build.html comes back as one line in the delivery
let ownText = '';
try {
  const order = JSON.parse(sessionStorage.getItem('fb-own-bunch') || '[]');
  if (order.length && window.BUNCH) {
    const c = order.reduce((o, id) => ((o[id] = (o[id] || 0) + 1), o), {});
    ownText = `${order.length} ${order.length === 1 ? 'stem' : 'stems'}: ${BUNCH.describe(c)}`;
    bag.own = 1;
  }
} catch (err) { /* storage can be off */ }
// a card written on the bunch builder fills the basket's card message
try { const note = sessionStorage.getItem('fb-own-card'); if (note) $('.tk-form [name=msg]').value = note; } catch (err) { /* storage can be off */ }

// ---------- ticket ----------
const tk = $('#ticket'), scrim = $('.scrim');
const total = () => Object.values(bag).reduce((a, b) => a + b, 0);
function miniChart(svgEl) {
  svgEl.innerHTML = '';
  drawIsland(svgEl, { sw: 3 });
  el('circle', { cx: A.field.x, cy: A.field.y, r: 16, fill: '#FFFFFF', stroke: '#F09366', 'stroke-width': 4 }, svgEl);
  if (dest) { el('path', { d: lastRoute, fill: 'none', stroke: '#243D46', 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svgEl); el('path', { d: lastRoute, fill: 'none', stroke: '#F09366', 'stroke-width': 6, 'stroke-dasharray': '14 12', 'stroke-linecap': 'round' }, svgEl); el('circle', { cx: dest.x, cy: dest.y, r: 12, fill: '#F09366' }, svgEl); }
}
function sync(bump) {
  const n = total();
  $$('.tk-count').forEach((e) => { e.textContent = n; if (e.closest('.tk-btn')) e.hidden = !n; });
  $('.tk-btn').setAttribute('aria-label', `Your basket, ${n} ${n === 1 ? 'bunch' : 'bunches'}`);
  $$('.lg-add').forEach((b) => { const q = bag[b.dataset.id] || 0; b.classList.toggle('on', q > 0); b.textContent = q ? `× ${q}` : 'Add'; b.setAttribute('aria-label', q ? `Add another ${byId[b.dataset.id].name}, ${q} added` : `Add ${byId[b.dataset.id].name}`); });
  $('.dock-txt').textContent = [dest ? `To ${dest.name}` : 'Your delivery', n ? `${n} ${n === 1 ? 'bunch' : 'bunches'}` : ''].filter(Boolean).join(' · ');
  $('.tk-lines').innerHTML = ITEMS.filter((i) => bag[i.id]).map((i) => `<li>${i.img ? `<img src="img/${i.img.replace('.webp', '-380.webp')}" alt="" loading="lazy" style="object-position:${i.pos || '50% 50%'}">` : glyph(i, 56)}<span>${i.name}${i.id === 'own' ? `<small class="tk-own">${ownText}. <a href="build.html">Change stems</a></small>` : ''}</span><span class="step"><button type="button" data-d="-1" data-id="${i.id}" aria-label="One fewer ${i.name}">−</button><span>${bag[i.id]}</span><button type="button" data-d="1" data-id="${i.id}" aria-label="One more ${i.name}">+</button></span></li>`).join('');
  $('.tk-empty').hidden = n > 0;
  if ($('.tk-dest')) $('.tk-dest').textContent = dest ? `To ${dest.name}, about ${dest.miles.toFixed(1)} miles from the field.` : 'No address checked yet. Check one first and the route appears here.';
  if ($('.tk-change')) $('.tk-change').textContent = dest ? 'Change address' : 'Check an address';
}
$('.tk-lines').addEventListener('click', (e) => { const b = e.target.closest('button[data-d]'); if (!b) return; const id = b.dataset.id; bag[id] = Math.max(0, Math.min(9, (bag[id] || 0) + +b.dataset.d)); if (!bag[id]) delete bag[id]; sync(); });
let lastFocus;
const desk = () => matchMedia('(min-width: 900px)').matches;
function view(v) { $$('.tk-view').forEach((x) => (x.hidden = x.dataset.v !== v)); }
function openTk(start = 0) {
  loadAddresses();
  (window.requestIdleCallback || ((f) => setTimeout(f, 60)))(prepRoads);
  lastFocus = document.activeElement; view('main'); sync(); setStep(typeof start === 'number' ? start : 0, 0, true); tk.hidden = false; scrim.hidden = false;
  if (window.gsap && !reduce) { gsap.fromTo(scrim, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }); gsap.fromTo(tk, desk() ? { y: 24, scale: 0.96, opacity: 0 } : { yPercent: 100 }, { y: 0, yPercent: 0, scale: 1, opacity: 1, duration: desk() ? 0.5 : 0.7, ease: 'expo.out', clearProps: 'transform,opacity' }); }
  $('.tk-close').focus();
}
function closeTk(after) {
  const done = () => { tk.hidden = true; scrim.hidden = true; if (typeof after === 'function') after(); else lastFocus && lastFocus.focus && lastFocus.focus(); };
  if (!window.gsap || reduce) return done();
  gsap.to(scrim, { autoAlpha: 0, duration: 0.25 });
  gsap.to(tk, Object.assign(desk() ? { y: 16, scale: 0.97, opacity: 0 } : { yPercent: 100 }, { duration: desk() ? 0.25 : 0.4, ease: 'power3.in', onComplete: () => { gsap.set(tk, { clearProps: 'transform,opacity' }); done(); } }));
}
// keep the delivery bar out of the way while the hero still owns the screen
const heroZone = $('.hero');
let dockQueued = false;
const dockCheck = () => {
  dockQueued = false;
  const dock = $('.dock');
  if (!dock || !heroZone) return;
  const r = heroZone.getBoundingClientRect();
  dock.classList.toggle('away', r.bottom > innerHeight * 0.4);
};
const queueDock = () => { if (!dockQueued) { dockQueued = true; requestAnimationFrame(dockCheck); } };
addEventListener('scroll', queueDock, { passive: true }); addEventListener('resize', queueDock); addEventListener('load', queueDock); dockCheck();
// ---------- more than bouquets: tabs ----------
const tabs = $$('.mo-tabs [role=tab]');
function pickTab(t, focus) {
  const cur = tabs.find((x) => x.getAttribute('aria-selected') === 'true');
  if (cur === t) return;
  tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
  if (focus) t.focus();
  const panel = $('#' + t.getAttribute('aria-controls'));
  if (window.gsap && !reduce) {
    gsap.fromTo($('.mo-pic img', panel), { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'expo.out' });
    gsap.fromTo($$('.mo-txt > *', panel), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out' });
  }
}
tabs.forEach((t, k) => {
  t.addEventListener('click', () => pickTab(t));
  t.addEventListener('keydown', (e) => {
    const n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (e.key === 'Home') { e.preventDefault(); pickTab(tabs[0], true); }
    else if (e.key === 'End') { e.preventDefault(); pickTab(tabs[tabs.length - 1], true); }
    else if (n) { e.preventDefault(); pickTab(tabs[(k + n + tabs.length) % tabs.length], true); }
  });
});

// ---------- meet the grower: island mark and the name reveal ----------
{
  const gi = $('.gr-island');
  A.paths.forEach((d) => el('path', { d }, gi));
  const bb = gi.getBBox(), pad = 10;
  gi.setAttribute('viewBox', `${bb.x - pad} ${bb.y - pad} ${bb.width + pad * 2} ${bb.height + pad * 2}`);
  $$('path', gi).forEach((p) => p.setAttribute('vector-effect', 'non-scaling-stroke'));
  if (window.gsap && window.ScrollTrigger && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.set('.gr-name > span', { yPercent: 108 });
    gsap.set('.gr-photo', { clipPath: 'inset(0% 100% 0% 0%)' });
    gsap.set(['.gr-eyebrow', '.gr-cap', '.gr-story', '.gr-foot', '.gr-island'], { opacity: 0, y: 8 });
    gsap.timeline({ scrollTrigger: { trigger: '.grower', start: 'top 80%', once: true } })
      .to('.gr-first > span', { yPercent: 0, duration: 0.88, ease: 'power3.out' }, 0)
      .to('.gr-photo', { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.95, ease: 'power3.out' }, 0.09)
      .to('.gr-last > span', { yPercent: 0, duration: 0.88, ease: 'power3.out' }, 0.19)
      .to(['.gr-eyebrow', '.gr-cap', '.gr-story', '.gr-foot', '.gr-island'], { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out', stagger: 0.05 }, 0.45);
  }
}

// ---------- footer island: the coastline alone ----------
{
  const fi = $('.ft-island');
  A.paths.forEach((d) => el('path', { d }, fi));
  const bb = fi.getBBox(), pad = 14;
  fi.setAttribute('viewBox', `${bb.x - pad} ${bb.y - pad} ${bb.width + pad * 2} ${bb.height + pad * 2}`);
  $$('path', fi).forEach((p) => p.setAttribute('vector-effect', 'non-scaling-stroke'));
}

// the navbar gains a soft frosted background once the page has moved
{
  const hd = $('.hd');
  const stick = () => hd.classList.toggle('stuck', scrollY > 12);
  addEventListener('scroll', stick, { passive: true }); stick();
}

// phone menu
const navBtn = $('.nav-toggle'), nav = $('.nav');
const setNav = (open) => { navBtn.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open); $('.nt-txt').textContent = open ? 'Close' : 'Menu'; if (open && window.gsap && !reduce) gsap.fromTo('.nav.open a', { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.04 }); };
navBtn.addEventListener('click', () => setNav(navBtn.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setNav(false); navBtn.focus(); } });
$$('.tk-btn, .dock-btn').forEach((b) => b.addEventListener('click', openTk));
$('.tk-close').addEventListener('click', closeTk);
// keep Tab inside the basket while it is open
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
tk.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const f = $$(FOCUSABLE, tk).filter((el) => el.offsetWidth || el.offsetHeight || el === document.activeElement);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});
scrim.addEventListener('click', closeTk);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !tk.hidden) closeTk(); });
const form = $('.tk-form');
const tomorrow = (() => { const d = new Date(); d.setDate(d.getDate() + 1); const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; })();
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const longDate = (v) => new Date(v + 'T12:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
form.elements.date.min = tomorrow;

// ---------- the basket, one step at a time ----------
const STEPS = ['Your flowers', 'Where are they going?', 'When should they arrive?', 'Check and send'];
let step = 0;
const steps = $$('.tk-step');
function setStep(n, dir = 1, instant = false) {
  step = n;
  $('.tk-kicker').hidden = false; $('.tk-prog').hidden = false;
  steps.forEach((el) => (el.hidden = +el.dataset.s !== n));
  $$('.tk-prog li').forEach((li, k) => li.classList.toggle('on', k <= n));
  $('.tk-n').textContent = n + 1;
  $('.tk-title').textContent = STEPS[n];
  $('.tk-back').hidden = n === 0;
  const next = $('.tk-next');
  next.textContent = n === 3 ? 'Send request' : 'Continue';
  next.classList.toggle('send', n === 3);
  $('.tk-err').textContent = '';
  if (n === 2) chips();
  if (n === 3) review();
  $('.tk-body').scrollTop = 0;
  const el = steps[n];
  if (!instant && window.gsap && !reduce) {
    gsap.fromTo(el, { x: dir * 36, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: 'expo.out', clearProps: 'transform' });
    gsap.fromTo('.tk-title', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' });
  }
  if (!instant) { const first = el.querySelector('input:not([type=date]), textarea'); first && desk() && first.focus({ preventScroll: true }); }
}
// day buttons: the next eight days from tomorrow
function chips() {
  const box = $('.day-chips'), f = form.elements;
  if (!box.children.length) {
    const d = new Date(); let html = '';
    for (let k = 1; k <= 8; k++) {
      d.setDate(d.getDate() + 1);
      const wd = k === 1 ? 'Tmrw' : d.toLocaleDateString('en-US', { weekday: 'short' });
      html += `<button type="button" data-d="${iso(d)}" aria-pressed="false" aria-label="${longDate(iso(d))}"><b>${wd}</b><span>${d.getDate()}</span></button>`;
    }
    box.innerHTML = html;
  }
  $$('button', box).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.d === f.date.value)));
}
$('.day-chips').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-d]'); if (!b) return;
  form.elements.date.value = b.dataset.d; form.elements.date.setAttribute('aria-invalid', 'false');
  $('.day-chips').classList.remove('bad'); $('.tk-err').textContent = '';
  chips();
  if (window.gsap && !reduce) gsap.fromTo(b, { scale: 0.92 }, { scale: 1, duration: 0.5, ease: 'elastic.out(1,0.45)' });
});
form.elements.date.addEventListener('change', chips);
function review() {
  const f = form.elements, n = total();
  const flowers = ITEMS.filter((i) => bag[i.id]).map((i) => `${i.name}${bag[i.id] > 1 ? ' × ' + bag[i.id] : ''}`).join(', ');
  const row = (k, v, s) => `<div><dt>${k}</dt><dd>${v}</dd><button type="button" data-go="${s}">Edit</button></div>`;
  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  $('.tk-review').innerHTML = row('Flowers', `${n} ${n === 1 ? 'bunch' : 'bunches'}: ${esc(flowers)}`, 0)
    + row('To', `${esc(f.rname.value.trim())}<br>${esc(f.addr.value.trim())}`, 1)
    + row('Arrives', f.date.value ? longDate(f.date.value) : '', 2)
    + row('Card', f.msg.value.trim() ? esc(f.msg.value.trim()) : '<span style="color:var(--ink2);font-weight:400">No message</span>', 2);
}
// anything marked data-open-basket, and the #basket link the bunch builder sends
// people back with, open the basket at the address step
$$('[data-open-basket]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); openTk(1); }));
if (location.hash === '#basket') { history.replaceState(null, '', location.pathname); setTimeout(() => openTk(1), 1800); }
$('.tk-review').addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) setStep(+b.dataset.go, -1); });
// each step checks only its own questions
function check(n) {
  const f = form.elements, bad = [];
  const need = (el, ok, msg) => { if (el) el.setAttribute('aria-invalid', ok ? 'false' : 'true'); if (!ok) bad.push(msg); };
  if (n === 0) need(null, total() > 0, 'Add at least one bunch from the menu, or build your own.');
  if (n === 1) {
    need(inp, !!dest, 'Type the delivery address and press Check delivery.');
    need(f.rname, f.rname.value.trim(), "Add the recipient's name.");
  }
  if (n === 2) { const ok = f.date.value && f.date.value >= tomorrow; need(f.date, ok, 'Pick a day, tomorrow or later.'); $('.day-chips').classList.toggle('bad', !ok); }
  if (n === 3) need(f.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value), 'Add an email Anita can reply to.');
  $('.tk-err').textContent = bad.join(' ');
  if (bad.length && window.gsap && !reduce) gsap.fromTo('.tk-err', { x: -6 }, { x: 0, duration: 0.5, ease: 'elastic.out(1,0.3)' });
  return !bad.length;
}
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!check(step)) return;
  if (step < 3) return setStep(step + 1, 1);
  for (let k = 0; k < 3; k++) if (!check(k)) return setStep(k, -1);
  view('done');
  $('.done-route').textContent = `From our field to ${dest.name}, about ${dest.miles.toFixed(1)} miles by road.`;
  playRoute($('.done-map'));
  $('.tk-title').textContent = 'All done'; $('.tk-kicker').hidden = true; $('.tk-prog').hidden = true;
  if (window.gsap && !reduce) {
    const c = $('.tk-tick circle'), t = $('.tk-tick path');
    [c, t].forEach((p) => { const L = p.getTotalLength(); gsap.fromTo(p, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: p === c ? 0.7 : 0.45, delay: p === c ? 0 : 0.55, ease: 'power2.out' }); });
    gsap.from('.tk-doneview > :not(.tk-tick)', { opacity: 0, y: 14, duration: 0.6, stagger: 0.07, delay: 0.6, ease: 'power3.out' });
  }
});
$('.tk-back').addEventListener('click', () => step > 0 && setStep(step - 1, -1));
$('.tk-browse').addEventListener('click', () => closeTk(() => $('#flowers').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })));
$('.tk-finish').addEventListener('click', () => closeTk());

// ---------- photos: reveal once loaded and in view ----------
function reveal(img, delay = 0) {
  const fig = img.closest('figure');
  const cap = fig && fig.querySelector('figcaption');
  gsap.set(img, { clipPath: 'inset(14% 8% 14% 8%)', opacity: 0, scale: 1.1 });
  cap && gsap.set(cap, { opacity: 0, y: 10 });
  ScrollTrigger.create({ trigger: img, start: 'top 92%', once: true, onEnter: () => {
    const go = () => { gsap.to(img, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: img.closest('.pl-frame') ? 1.12 : 1, duration: 1.4, delay, ease: 'expo.out' }); cap && gsap.to(cap, { opacity: 1, y: 0, duration: 0.8, delay: delay + 0.35, ease: 'power3.out' }); };
    (img.decode ? img.decode() : Promise.resolve()).then(go, go);
  } });
}
// img/foo.webp -> the crops that exist beside it, so a phone never pulls the full file
const IMGW = { 'greenhouse-harvest.webp': 1024, 'coneflowers.webp': 1024, 'field-bouquet.webp': 1024 };
function setFor(src) {
  const full = IMGW[src.split('/').pop()] || 1440;
  const base = src.replace(/\.webp$/, '');
  const out = [380, 760, 1140].filter((w) => w < full * 0.92).map((w) => `${base}-${w}.webp ${w}w`);
  out.push(`${src} ${full}w`);
  return out.join(', ');
}
function fadeSwap(img, src, alt) {
  // compare with the photo last asked for, not the one on screen: a second change
  // during the fade-out used to be ignored, leaving the wrong photo under a caption
  if ((img.dataset.want || img.getAttribute('src')) === src) return;
  img.dataset.want = src;
  const put = () => { img.srcset = setFor(src); img.src = src; img.alt = alt; };
  if (!window.gsap || reduce) { put(); return; }
  const show = () => { if (img.dataset.want === src) gsap.fromTo(img, { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out', overwrite: true }); };
  gsap.to(img, { opacity: 0, scale: 0.98, duration: 0.2, ease: 'power2.in', overwrite: true, onComplete: () => {
    put();
    (img.decode ? img.decode() : Promise.resolve()).then(show, show);
  } });
}

// ---------- the wordmark: shown through windows onto the untouched artwork, one per letter group ----------
const CUTS = [0, 45, 162.5, 265, 321, 365, 410, 463.5, 510, 554.5, 619];
function makeWM(box) {
  box.innerHTML = CUTS.slice(0, -1).map((x0, k) => { const w = CUTS[k + 1] - x0; return `<span class="wl" style="left:${(x0 / 6.19).toFixed(3)}%;width:${(w / 6.19).toFixed(3)}%"><i style="width:100%"><img src="img/wordmark.png" alt="" style="left:${(-x0 / w * 100).toFixed(3)}%"></i></span>`; }).join('');
  return box;
}
makeWM($('.intro .wm'));
const brand = $('.brand'), brandImg = $('.brand-word');
const brandWM = makeWM(document.createElement('span')); brandWM.className = 'wm'; brandWM.setAttribute('aria-hidden', 'true');
brandImg.replaceWith(brandWM);
brand.addEventListener('mouseenter', () => { if (window.gsap && !reduce) gsap.fromTo($$('.wl', brandWM), { y: 0 }, { y: -5, duration: 0.22, ease: 'power2.out', yoyo: true, repeat: 1, stagger: 0.04, overwrite: true }); });

// ---------- intro: the wordmark, then draw the island and zoom into the field ----------
function run() {
  gsap.registerPlugin(MotionPathPlugin, ScrollTrigger, Flip, ...(window.SplitText ? [SplitText] : []));
  sync();
  if (reduce) { endIntro(); clearTimeout(safety); markIntro(); return; }
  $$('.pl img').forEach((img) => { const row = img.closest('.s3');  const i = row ? [...row.querySelectorAll('img')].indexOf(img) : 0; reveal(img, desk() ? i * 0.12 : 0); });
  gsap.set(brandWM, { opacity: 0 });
  // Split into lines on wide screens only, and only once the face is in. Narrow
  // screens rise as one block: SplitText honours the desktop-only <br> even while
  // it is hidden, which re-wrapped the headline for a second on every load.
  const heroSplit = window.SplitText && desk() && document.fonts.check('48px Fraunces')
    ? SplitText.create('.hero h1', { type: 'lines', mask: 'lines', linesClass: 'split-line' }) : null;
  if (heroSplit) gsap.set(heroSplit.lines, { yPercent: 110 });
  gsap.set([heroSplit ? null : '.hero h1', '.masthead', '.nav', '.tk-btn', '.nav-toggle'].filter(Boolean), { opacity: 0, y: 18 });
  gsap.set('.hero-bg', { clipPath: 'inset(0% 0% 100% 0%)', scale: 1.08 });
  const parts = $$('.intro .wl i');
  gsap.set(parts, { yPercent: (k) => (k % 2 ? -104 : 104) });
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: () => { clearTimeout(safety); endIntro(); markIntro(); } });
  if (seenIntro) {
    // already seen this visit: straight to the page
    endIntro(); clearTimeout(safety);
    gsap.set(brandWM, { opacity: 1 });
  } else {
    tl.to(parts, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: { each: 0.075, from: 'start' } }, 0.2)
      .to('.intro-rule', { scaleX: 1, duration: 0.9, ease: 'power3.inOut' }, '-=0.6')
      .to('.intro-note', { opacity: 1, duration: 0.6 }, '<0.3')
      .to(['.intro-rule', '.intro-note'], { opacity: 0, duration: 0.35 }, '+=0.55')
      .add(Flip.fit('.intro .wm', brandWM, { duration: 1, ease: 'power3.inOut' }), '<0.1')
      .to('.intro', { backgroundColor: 'rgba(253,234,222,0)', duration: 0.7 }, '<0.3')
      .set(brandWM, { opacity: 1 }).set('.intro .wm', { opacity: 0 });
  }
  tl.add(heroSplit ? gsap.to(heroSplit.lines, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.09, onComplete: () => heroSplit.revert() }) : gsap.to('.hero h1', { opacity: 1, y: 0, duration: 0.9 }), seenIntro ? 0.1 : '-=0.3')
    .to('.masthead', { opacity: 1, y: 0, duration: 0.9 }, '<0.3')
    .to('.hero-bg', { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.4, ease: 'expo.out' }, '<0.1')
    .to(['.nav', '.tk-btn', '.nav-toggle'], { opacity: 1, y: 0, duration: 0.6, clearProps: 'transform' }, '<');
}
try { if (window.gsap) run(); else { endIntro(); sync(); } } catch (err) { console.error(err); endIntro(); }
}
