/* Build-your-bunch drawing: a kraft paper wrap and illustrated stems for the six flowers in the field. Shared by the home page teaser and build.html. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = () => (window.gsap && !reduce ? window.gsap : null);

  const FLOWERS = [
    { id: 'daff', name: 'Daffodils', one: 'daffodil', season: 'Spring', pal: [['#F9DC4A', '#F39A2B', '#F7B84A'], ['#FFF6D6', '#F39A2B', '#F7C35A'], ['#F6C915', '#E8A80C', '#FBE37A']] },
    { id: 'tulip', name: 'Tulips', one: 'tulip', season: 'Spring', pal: [['#E0567F', '#C93A68', '#EE7C9C'], ['#F4A3B6', '#E27896', '#F9C6D2'], ['#F08A5D', '#D9683F', '#F6AE85']] },
    { id: 'snap', name: 'Snapdragons', one: 'snapdragon', season: 'Summer', pal: [['#E2557A', '#F7B7C7'], ['#F6EBCF', '#EED49A'], ['#F2A0B8', '#FBD3DE']] },
    { id: 'zinnia', name: 'Zinnias', one: 'zinnia', season: 'Summer', pal: [['#F2662E', '#F58A4E', '#7A3E12'], ['#EE5A8F', '#F38BB0', '#6B2A3A'], ['#F6A84A', '#F9C77A', '#7A3E12']] },
    { id: 'cone', name: 'Coneflowers', one: 'coneflower', season: 'Summer', pal: [['#D46FA6', '#E79AC3', '#7A4321'], ['#C85A97', '#DC88B6', '#6B3B1F']] },
    { id: 'dahlia', name: 'Dahlias', one: 'dahlia', season: 'Summer', pal: [['#B0124E', '#D33D6E', '#F3B6C4'], ['#F09366', '#F5B08E', '#FDEADE'], ['#F3D8D0', '#E6B3A4', '#FBEDE7']] }
  ];
  const byId = Object.fromEntries(FLOWERS.map((f) => [f.id, f]));
  const ORIENTED = { tulip: 1, snap: 1, cone: 1 };

  const petal = (len, w) => `M0,0 C${w},${-len * 0.35} ${w * 0.8},${-len * 0.8} 0,${-len} C${-w * 0.8},${-len * 0.8} ${-w},${-len * 0.35} 0,0Z`;
  const ring = (n, f, off = 0) => Array.from({ length: n }, (_, k) => f((360 / n) * k + off)).join('');

  // each head is drawn around 0,0; oriented heads grow "up" along -y
  const HEAD = {
    daff: (p) => ring(6, (r) => `<ellipse cx="0" cy="-11" rx="6.8" ry="12.5" fill="${p[0]}" transform="rotate(${r})"/>`) +
      `<circle r="8" fill="${p[1]}"/><circle r="4.6" fill="${p[2]}"/>`,
    tulip: (p) => `<path d="M-13,2 C-17,-14 -10,-30 0,-32 C10,-30 17,-14 13,2 C8,10 -8,10 -13,2Z" fill="${p[0]}"/>` +
      `<path d="M-13,2 C-15,-12 -9,-25 -2,-29 C1,-16 1,-3 -1,8 C-7,8 -11,6 -13,2Z" fill="${p[1]}"/>` +
      `<path d="M13,2 C15,-12 9,-25 2,-29 C-1,-16 -1,-3 1,8 C7,8 11,6 13,2Z" fill="${p[2]}"/>`,
    snap: (p) => Array.from({ length: 9 }, (_, k) => { const r = 7.4 - k * 0.5, x = (k % 2 ? 4.5 : -4.5) * (1 - k / 11); return `<ellipse cx="${x.toFixed(1)}" cy="${-k * 8}" rx="${r.toFixed(1)}" ry="${(r * 0.86).toFixed(1)}" fill="${k % 3 === 2 ? p[1] : p[0]}"/>`; }).reverse().join('') +
      `<ellipse cx="0" cy="-74" rx="2.6" ry="4.5" fill="#7FA06A"/>`,
    zinnia: (p) => ring(16, (r) => `<ellipse cx="0" cy="-12" rx="5.2" ry="10.5" fill="${p[0]}" transform="rotate(${r})"/>`) +
      ring(11, (r) => `<ellipse cx="0" cy="-7.5" rx="4" ry="7" fill="${p[1]}" transform="rotate(${r})"/>`, 16) +
      `<circle r="5.4" fill="${p[2]}"/>` + ring(8, (r) => `<circle cx="0" cy="-3.6" r="1.1" fill="#F7C94A" transform="rotate(${r})"/>`),
    cone: (p) => [-78, -54, -30, -8, 14, 36, 60, 80].map((t, k) => `<ellipse cx="0" cy="-13" rx="3.6" ry="12" fill="${k % 2 ? p[1] : p[0]}" transform="rotate(${180 + t})"/>`).join('') +
      `<path d="M-9.5,1 C-10,-13 10,-13 9.5,1Z" fill="${p[2]}"/>` + [[-4, -4], [1, -7], [5, -3], [-1, -2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#B5652E"/>`).join(''),
    dahlia: (p) => ring(16, (r) => `<path d="${petal(25, 6.5)}" fill="${p[0]}" transform="rotate(${r})"/>`) +
      ring(12, (r) => `<path d="${petal(18, 5.5)}" fill="${p[1]}" transform="rotate(${r})"/>`, 15) +
      ring(8, (r) => `<path d="${petal(10, 4)}" fill="${p[2]}" transform="rotate(${r})"/>`, 22) + `<circle r="3" fill="${p[1]}"/>`
  };

  function thumb(id, k = 0) {
    const f = byId[id], p = f.pal[k % f.pal.length];
    const shift = id === 'snap' ? 'translate(0,34) scale(.78)' : id === 'tulip' ? 'translate(0,20) scale(1.25)' : id === 'cone' ? 'translate(0,2) scale(1.45)' : 'scale(1.15)';
    return `<svg viewBox="-34 -34 68 68" aria-hidden="true" focusable="false"><g transform="${shift}">${HEAD[id](p)}</g></svg>`;
  }

  // slots fan out from the middle of the wrap; a = angle in degrees, l = length from the base
  const SLOTS = [[0, 300], [-14, 286], [14, 290], [-27, 262], [27, 266], [-6, 256], [7, 262], [-20, 302], [21, 306], [-34, 240], [34, 238], [-10, 324], [11, 326], [-2, 236], [24, 250], [-40, 222], [40, 226], [3, 342]];
  const MAX = SLOTS.length;
  const BASE = [200, 430];

  const WRAP_BACK = `<path d="M200,494 L44,178 Q66,158 90,174 Q116,144 150,166 Q176,138 204,160 Q234,136 258,164 Q290,144 314,168 Q338,154 356,178 Z" fill="#C49A70"/>
    <path d="M200,494 L44,178 Q66,158 90,174 L200,494Z" fill="#B48A62" opacity=".55"/>
    <path d="M120,220 L150,300 M262,200 L240,280 M300,214 L272,268" stroke="#7A5634" stroke-opacity=".18" stroke-width="1.4" fill="none"/>`;
  const WRAP_FRONT = `<path d="M200,494 L82,296 Q130,320 176,300 Q214,284 250,292 Q290,276 324,260 Z" fill="#D8B68D"/>
    <path d="M200,494 L176,300 Q214,284 250,292 Q290,276 324,260 Z" fill="#E4C79F"/>
    <path d="M118,352 L162,334 M150,420 L178,392 M232,330 L262,370 M276,300 L252,344 M200,300 L196,350" stroke="#7A5634" stroke-opacity=".16" stroke-width="1.4" fill="none"/>
    <path d="M144,396 Q200,414 250,390" stroke="#8A6A44" stroke-width="4.2" fill="none" stroke-linecap="round"/>
    <path d="M146,405 Q200,423 247,399" stroke="#A88458" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <g fill="none" stroke="#8A6A44" stroke-width="3.6" stroke-linecap="round"><ellipse cx="183" cy="400" rx="15" ry="8" transform="rotate(-24 183 400)"/><ellipse cx="213" cy="398" rx="15" ry="8" transform="rotate(22 213 398)"/><path d="M196,404 Q190,424 182,444 M200,405 Q208,426 214,446"/></g>
    <circle cx="198" cy="403" r="4.6" fill="#8A6A44"/>`;

  function mount(svg, opts = {}) {
    svg.setAttribute('viewBox', '0 0 400 500');
    svg.innerHTML = `<g class="w-paper">${WRAP_BACK}</g><g class="w-stems"></g><g class="w-front">${WRAP_FRONT}</g>`;
    const stems = svg.querySelector('.w-stems');
    const list = []; // {id, g, l}
    const used = {};

    function make(id, slot) {
      const f = byId[id];
      const k = used[id] = (used[id] || 0) + 1;
      const p = f.pal[(k - 1) % f.pal.length];
      let [a, l] = SLOTS[slot];
      if (id === 'snap') l -= 34;
      if (id === 'daff' || id === 'zinnia') l -= 6;
      const rad = (a * Math.PI) / 180, [bx, by] = BASE;
      const hx = bx + l * Math.sin(rad), hy = by - l * Math.cos(rad);
      const bend = (slot % 2 ? 1 : -1) * 10;
      const mx = (bx + hx) / 2 + bend * Math.cos(rad), my = (by + hy) / 2 + bend * Math.sin(rad);
      const leaf = (id === 'tulip' || id === 'daff' || id === 'snap')
        ? `<path d="M0,0 C7,-7 18,-8 30,-4 C18,1 8,3 0,0Z" fill="#6E9259" transform="translate(${(bx + (hx - bx) * 0.58).toFixed(1)},${(by + (hy - by) * 0.58).toFixed(1)}) rotate(${a - 90 + (slot % 2 ? 42 : -42)})"/>` : '';
      const rot = ORIENTED[id] ? a : (slot * 23) % 40 - 20;
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'stem');
      g.dataset.id = id;
      g.innerHTML = `<g class="st-in"><path d="M${bx},${by} Q${mx.toFixed(1)},${my.toFixed(1)} ${hx.toFixed(1)},${hy.toFixed(1)}" stroke="#5E7F4E" stroke-width="${id === 'snap' ? 3.6 : 3.1}" fill="none" stroke-linecap="round"/>${leaf}<g transform="translate(${hx.toFixed(1)},${hy.toFixed(1)}) rotate(${rot})"><g class="hd"><g transform="scale(${id === 'snap' ? 1.2 : 1.55})">${HEAD[id](p)}</g></g></g></g>`;
      return { g, l, hx, hy };
    }

    function add(id, animate = true) {
      if (list.length >= MAX || !byId[id]) return false;
      const slot = list.length;
      const s = make(id, slot);
      const item = { id, slot, ...s };
      // taller stems sit behind shorter ones
      const before = list.filter((o) => o.g.parentNode).sort((x, y) => y.l - x.l).find((o) => o.l < s.l);
      stems.insertBefore(s.g, before ? before.g : null);
      list.push(item);
      const g = G();
      if (g && animate) {
        g.fromTo(s.g.querySelector('.st-in'), { y: 150, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, ease: 'back.out(1.25)' });
        g.fromTo(s.g.querySelector('.hd'), { scale: 0.2 }, { scale: 1, duration: 0.7, delay: 0.32, ease: 'back.out(2.2)', transformOrigin: '50% 50%' });
        g.fromTo(svg.querySelectorAll('.w-paper, .w-front'), { rotation: -1.6 }, { rotation: 0, duration: 0.9, ease: 'elastic.out(1,0.35)', svgOrigin: '200 494' });
      }
      return true;
    }
    function drop(item, animate) {
      used[item.id]--;
      const g = G();
      if (g && animate) g.to(item.g.querySelector('.st-in'), { y: 150, opacity: 0, duration: 0.45, ease: 'power2.in', onComplete: () => item.g.remove() });
      else item.g.remove();
    }
    function removeLast(animate = true) { const item = list.pop(); if (item) drop(item, animate); return !!item; }
    function remove(id, animate = true) {
      for (let k = list.length - 1; k >= 0; k--) if (list[k].id === id) { const [item] = list.splice(k, 1); drop(item, animate); return true; }
      return false;
    }
    function clear(animate = true) { while (list.length) drop(list.pop(), animate); }
    const counts = () => list.reduce((o, s) => ((o[s.id] = (o[s.id] || 0) + 1), o), {});
    return { add, remove, removeLast, clear, counts, size: () => list.length, max: MAX, svg };
  }

  const describe = (c) => FLOWERS.filter((f) => c[f.id]).map((f) => `${c[f.id]} ${c[f.id] === 1 ? f.one : f.name.toLowerCase()}`).join(', ');

  window.BUNCH = { FLOWERS, byId, thumb, mount, describe, MAX };
})();
