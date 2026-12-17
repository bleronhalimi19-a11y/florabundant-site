(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const B = window.BUNCH;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gs = window.gsap && !reduce ? window.gsap : null;
  const KEY = 'fb-own-bunch', CARD = 'fb-own-card';

  const wrap = B.mount($('.bb-wrap'));
  const order = []; // ids in the order they were added, so it can be restored

  $('.bb-list').innerHTML = B.FLOWERS.map((f) => `<li><button type="button" class="bb-fl" data-id="${f.id}" aria-label="Add a ${f.one}">
    <span class="bb-disc">${B.thumb(f.id)}<span class="bb-plus" aria-hidden="true">+</span><span class="bb-n" aria-hidden="true" hidden>0</span></span>
    <span class="bb-name">${f.name}</span><span class="bb-season">${f.season}</span></button></li>`).join('');

  function update() {
    const n = wrap.size(), c = wrap.counts();
    $('.bb-pill').textContent = n ? `${n} ${n === 1 ? 'stem' : 'stems'} chosen` : 'No stems yet';
    $('.bb-hint').textContent = n >= wrap.max ? `That's a full wrap of ${wrap.max} stems.` : n ? 'Tap a flower again to add another stem.' : 'Tap flowers below to add them to your wrap.';
    $$('.bb-fl').forEach((b) => {
      const k = c[b.dataset.id] || 0, f = B.byId[b.dataset.id], badge = $('.bb-n', b);
      badge.hidden = !k; badge.textContent = k;
      b.classList.toggle('on', k > 0);
      b.disabled = n >= wrap.max;
      b.setAttribute('aria-label', k ? `Add another ${f.one}, ${k} in your wrap` : `Add a ${f.one}`);
    });
    const sum = $('.bb-sum');
    sum.hidden = !n;
    sum.textContent = n ? `In your wrap: ${B.describe(c)}.` : '';
    $('.bb-undo').disabled = $('.bb-clear').disabled = !n;
    $('.bb-go').disabled = !n;
    try { n ? sessionStorage.setItem(KEY, JSON.stringify(order)) : sessionStorage.removeItem(KEY); } catch (e) { /* storage can be off */ }
  }

  $('.bb-list').addEventListener('click', (e) => {
    const b = e.target.closest('.bb-fl');
    if (!b || !wrap.add(b.dataset.id)) return;
    order.push(b.dataset.id);
    update();
    if (gs) {
      gs.fromTo($('.bb-disc', b), { scale: 0.86 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1,0.4)' });
      gs.fromTo('.bb-pill', { scale: 1.08 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
    }
  });
  $('.bb-undo').addEventListener('click', () => { if (wrap.removeLast()) { order.pop(); update(); } });
  $('.bb-clear').addEventListener('click', () => { wrap.clear(); order.length = 0; update(); });
  // the card: what's typed appears on it straight away, in handwriting
  const ta = $('.bb-msg textarea'), card = $('.bb-wrapbox .bb-card'), txt = $('.bb-wrapbox .bb-card-txt'), mini = $('.bb-card-mini'), miniTxt = $('.bb-card-mini .bb-card-txt');
  let typing = null;
  function writeCard(animate) {
    const v = ta.value;
    $('.bb-count').textContent = `${v.length} / 140`;
    const was = !card.hidden;
    card.hidden = !v.trim();
    txt.textContent = v;
    mini.hidden = card.hidden; miniTxt.textContent = v; miniTxt.style.fontSize = v.length > 90 ? '17px' : '';
    // longer notes get slightly smaller writing so they stay on the card
    txt.style.fontSize = v.length > 90 ? '0.78em' : v.length > 50 ? '0.9em' : '';
    if (document.activeElement === ta) [txt, miniTxt].forEach((t) => { const c = document.createElement('span'); c.className = 'caret'; t.appendChild(c); });
    if (!card.hidden && !was && animate && gs) gs.fromTo([card, mini], { scale: 0.4, rotation: -24, opacity: 0, y: 30 }, { scale: 1, rotation: -6, opacity: 1, y: 0, duration: 0.8, ease: 'back.out(1.7)' });
    else if (!card.hidden && animate && gs) { clearTimeout(typing); gs.to(card, { rotation: -6 + (Math.random() * 2 - 1), duration: 0.25, overwrite: 'auto' }); }
    try { v.trim() ? sessionStorage.setItem(CARD, v) : sessionStorage.removeItem(CARD); } catch (e) { /* storage can be off */ }
  }
  ta.addEventListener('input', () => writeCard(true));
  ta.addEventListener('focus', () => writeCard(false));
  ta.addEventListener('blur', () => writeCard(false));
  try { ta.value = sessionStorage.getItem(CARD) || ''; } catch (e) { /* storage can be off */ }
  writeCard(false);

  $('.bb-go').addEventListener('click', () => {
    if (!wrap.size()) return;
    update();
    location.href = 'index.html#basket';
  });

  // come back to the same wrap
  let saved = [];
  try { saved = JSON.parse(sessionStorage.getItem(KEY) || '[]').filter((id) => B.byId[id]).slice(0, wrap.max); } catch (e) { saved = []; }

  if (gs) {
    gs.set(['.bb-hd', '.bb-status', '.bb-pick h2', '.bb-list li', '.bb-bar'], { opacity: 0, y: 16 });
    gs.set('.bb-wrap', { opacity: 0, y: 40 });
    const tl = gs.timeline({ defaults: { ease: 'power3.out' } });
    tl.to('.bb-hd', { opacity: 1, y: 0, duration: 0.6 }, 0.05)
      .to('.bb-wrap', { opacity: 1, y: 0, duration: 1, ease: 'expo.out' }, 0.15)
      .to('.bb-status', { opacity: 1, y: 0, duration: 0.6 }, 0.45)
      .to('.bb-pick h2', { opacity: 1, y: 0, duration: 0.5 }, 0.5)
      .to('.bb-list li', { opacity: 1, y: 0, duration: 0.55, stagger: 0.06 }, 0.55)
      .to('.bb-bar', { opacity: 1, y: 0, duration: 0.5 }, 0.7);
    saved.forEach((id, k) => tl.call(() => { wrap.add(id); order.push(id); update(); }, null, 0.9 + k * 0.12));
  } else {
    saved.forEach((id) => { wrap.add(id, false); order.push(id); });
  }
  update();
})();
