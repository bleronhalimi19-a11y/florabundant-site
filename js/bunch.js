/* Build-your-bunch: photographed stems placed into a photographed kraft wrap.
   The wrap is split at its opening, so stems sit between the back of the paper and the front flaps.
   Shared by the home page teaser and build.html. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = () => (window.gsap && !reduce ? window.gsap : null);
  const DIR = 'img/bunch/';

  // w, h: image size; ax: where the cut end of the stem sits across the image; hh: how far down the flower head reaches
  const FLOWERS = [
    { id: 'daff', hh: 150, name: 'Daffodils', one: 'daffodil', season: 'Spring', w: 149, h: 448, ax: 66 },
    { id: 'tulip', hh: 84, name: 'Tulips', one: 'tulip', season: 'Spring', w: 106, h: 360, ax: 59.5 },
    { id: 'snap', hh: 150, name: 'Snapdragons', one: 'snapdragon', season: 'Summer', w: 117, h: 438, ax: 53.7 },
    { id: 'zinnia', hh: 120, name: 'Zinnias', one: 'zinnia', season: 'Summer', w: 185, h: 339, ax: 93 },
    { id: 'cone', hh: 112, name: 'Coneflowers', one: 'coneflower', season: 'Summer', w: 215, h: 356, ax: 105.5 },
    { id: 'dahlia', hh: 158, name: 'Dahlias', one: 'dahlia', season: 'Summer', w: 183, h: 342, ax: 83 }
  ];
  const byId = Object.fromEntries(FLOWERS.map((f) => [f.id, f]));

  const thumb = (id) => `<img src="${DIR}${id}-thumb.webp" alt="" width="160" height="160" loading="lazy" decoding="async">`;

  // the wrap photo, scaled into a 400 x 720 frame
  const WS = 1.4, WX = 76.8, WY = 210, WW = 176 * WS, WH = 359 * WS;
  const LIP = [[-7, 93], [5, 96], [23, 111], [43, 124], [61, 133], [75, 132], [93, 123], [118, 113], [143, 105], [175, 95], [183, 93]]
    .map(([x, y]) => [WX + x * WS, WY + y * WS]);
  const BASE = [200, 540];
  // a = angle in degrees, d = how far the stem sits down into the wrap (negative lifts it)
  const SLOTS = [[0, 0], [-9, 24], [9, 18], [-16, 44], [16, 40], [-4, 56], [5, 50], [-12, 4], [12, 10], [-21, 66], [20, 62], [-7, -16], [7, -12], [0, 78], [14, 72], [-24, 82], [24, 80], [2, -26]];
  const MAX = SLOTS.length;
  let uid = 0;

  function mount(svg) {
    const id = `bw${++uid}`;
    const L0 = LIP[0], L1 = LIP[LIP.length - 1];
    // everything above the open top of the wrap
    const above = `M-200,-200 H600 V${L1[1]} ${LIP.slice().reverse().map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`).join(' ')} L-200,${L0[1]} Z`;
    svg.setAttribute('viewBox', '0 20 400 700');
    svg.innerHTML = `<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="-200" y="-200" width="800" height="1000">
        <path d="${above}" fill="#fff"/><image href="${DIR}wrap-mask.png" x="${WX}" y="${WY}" width="${WW}" height="${WH}"/></mask></defs>
      <g class="w-all"><g class="w-paper"><image href="${DIR}wrap-back.webp" x="${WX}" y="${WY}" width="${WW}" height="${WH}"/></g>
      <g class="w-stems" mask="url(#${id})"></g>
      <g class="w-front"><image href="${DIR}wrap-front.webp" x="${WX}" y="${WY}" width="${WW}" height="${WH}"/></g></g>`;
    const stems = svg.querySelector('.w-stems');
    const list = [];

    // the rim of the wrap at a given x (where the opening is lowest in the middle)
    function lipY(x) {
      if (x <= LIP[0][0]) return LIP[0][1];
      for (let k = 1; k < LIP.length; k++) if (x <= LIP[k][0]) { const [x0, y0] = LIP[k - 1], [x1, y1] = LIP[k]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0); }
      return LIP[LIP.length - 1][1];
    }
    function make(fid, slot) {
      const f = byId[fid];
      let [a, d] = SLOTS[slot];
      // lift the stem until the bottom of its head clears the rim, so a head is never cut by the paper
      const r = (a * Math.PI) / 180, c = Math.cos(r), sn = Math.sin(r);
      for (let n = 0; n < 60; n++) {
        const py = d - f.h + f.hh, x = BASE[0] - py * sn, y = BASE[1] + py * c;
        if (y < lipY(x) - 10) break;
        d -= 4;
      }
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'stem');
      g.setAttribute('transform', `translate(${BASE[0]},${BASE[1]}) rotate(${a}) translate(0,${d})`);
      g.innerHTML = `<g class="st-in"><g ${slot % 3 === 2 ? 'transform="scale(-1,1)"' : ''}><image href="${DIR}${fid}.webp" x="${-f.ax}" y="${-f.h}" width="${f.w}" height="${f.h}"/></g></g>`;
      return { g, d };
    }

    function add(fid, animate = true) {
      if (list.length >= MAX || !byId[fid]) return false;
      const slot = list.length;
      const s = make(fid, slot);
      // stems set deeper in the wrap sit in front
      const before = list.slice().sort((x, y) => x.d - y.d).find((o) => o.d > s.d);
      stems.insertBefore(s.g, before ? before.g : null);
      list.push({ id: fid, slot, ...s });
      const g = G();
      if (g && animate) {
        g.fromTo(s.g.querySelector('.st-in'), { y: 260, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'back.out(1.1)' });
        g.fromTo(svg.querySelector('.w-all'), { rotation: -1.2 }, { rotation: 0, duration: 0.9, ease: 'elastic.out(1,0.35)', svgOrigin: '200 700', overwrite: true, onComplete() { g.set(this.targets(), { clearProps: 'transform' }); } });
      }
      return true;
    }
    function drop(item, animate) {
      const g = G();
      if (g && animate) g.to(item.g.querySelector('.st-in'), { y: 260, opacity: 0, duration: 0.45, ease: 'power2.in', onComplete: () => item.g.remove() });
      else item.g.remove();
    }
    const removeLast = (animate = true) => { const item = list.pop(); if (item) drop(item, animate); return !!item; };
    const clear = (animate = true) => { while (list.length) drop(list.pop(), animate); };
    const counts = () => list.reduce((o, s) => ((o[s.id] = (o[s.id] || 0) + 1), o), {});
    return { add, removeLast, clear, counts, size: () => list.length, max: MAX, svg };
  }

  const describe = (c) => FLOWERS.filter((f) => c[f.id]).map((f) => `${c[f.id]} ${c[f.id] === 1 ? f.one : f.name.toLowerCase()}`).join(', ');

  window.BUNCH = { FLOWERS, byId, thumb, mount, describe, MAX };
})();
