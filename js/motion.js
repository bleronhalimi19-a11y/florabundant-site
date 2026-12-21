/* Florabundant motion layer: smooth scroll, line-by-line headings, image drift, staggered entrances.
   Runs after site.js. Everything here is decoration: with reduced motion, or without GSAP, the page is complete without it. */
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!window.gsap || !window.ScrollTrigger || reduce) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  gsap.registerPlugin(ScrollTrigger, ...[window.SplitText, window.DrawSVGPlugin].filter(Boolean));
  const desk = () => matchMedia('(min-width: 900px)').matches;

  // ---------- smooth scroll (wheel and trackpad; touch stays native) ----------
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: true, autoRaf: false });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    // the delivery panel scrolls on its own; hold the page still while it's open
    const tk = $('#ticket');
    if (tk) new MutationObserver(() => (tk.hidden ? lenis.start() : lenis.stop())).observe(tk, { attributes: true, attributeFilter: ['hidden'] });
    window.FB_LENIS = lenis;
  }

  // ---------- a thin coral line that tracks reading progress ----------
  const bar = document.createElement('div');
  bar.className = 'scroll-line';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  gsap.to(bar, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.3 } });

  // ---------- headings rise line by line from behind a mask ----------
  const heads = ['.sh-head h2', '.own h3', '.plates h2', '.more h2'];
  const splitIn = (sel) => {
    const el = $(sel);
    if (!el || !window.SplitText) return;
    SplitText.create(el, {
      type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
      onSplit(self) {
        return gsap.from(self.lines, { yPercent: 110, duration: 1.05, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      }
    });
  };
  const after = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  after.then(() => heads.forEach(splitIn));

  // supporting text and eyebrows follow their heading
  [['.sh-note', '.sh-head'], ['.mn-tabs', '.sh-head'], ['.pl-eyebrow', '.pl-head'], ['.pl-intro', '.pl-head'], ['.mo-tabs', '.more']].forEach(([sel, trig]) => {
    const el = $(sel); if (!el) return;
    gsap.from(el, { opacity: 0, y: 18, duration: 0.9, ease: 'power3.out', delay: 0.25, scrollTrigger: { trigger: trig, start: 'top 85%', once: true } });
  });

  // ---------- cards: rise in small groups as they arrive ----------
  // list rows arrive in small groups, a short lift only: the ink fill carries the emphasis
  gsap.set('.mn-card', { opacity: 0, y: 22 });
  ScrollTrigger.batch('.mn-card', {
    start: 'top 96%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.055, overwrite: true })
  });
  // the plate arrives with the list
  if ($('.cut-plate')) gsap.from('.cut-plate', { opacity: 0, y: 34, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.cut', start: 'top 88%', once: true } });

  [['.mo-card', 1], ['.own', 1]].forEach(([sel, sc]) => {
    const el = $(sel); if (!el) return;
    gsap.from(el, { opacity: 0, y: 40, scale: sc, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });

  // ---------- photos drift inside their frames ----------
  $$('.pl-frame img').forEach((img) => {
    gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  const grImg = $('.gr-photo img');
  if (grImg) {
    gsap.set(grImg, { scale: 1.14 });
    gsap.fromTo(grImg, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: '.gr-photo', start: 'top bottom', end: 'bottom top', scrub: true } });
  }
  // The photograph holds back a little while the hero scrolls, so the field
  // reads as something the page is moving across rather than a flat backdrop.
  if ($('.hero-bg')) {
    gsap.fromTo('.hero-bg', { yPercent: -4 }, { yPercent: 6, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  // The horizon opens. The arc is always fully opaque: fading it in turned it
  // grey over the photograph and let the hero's bottom edge read as a hard
  // line beneath it. Instead it is parked below the frame and slides up, and
  // .hero-open clips it, so at rest the field has the whole frame and the edge
  // is crisp the entire way. Set here rather than in the stylesheet: this file
  // returns early under reduced motion, where the arc simply sits at the foot
  // of the hero the way the reference site's does.
  if ($('.ho-b')) {
    gsap.set('.ho-b', { yPercent: 100 });
    gsap.to('.ho-b', { yPercent: 0, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: '55% top', scrub: 0.45 } });
  }

  // ---------- the build-your-own wrap tilts gently with the scroll ----------
  if ($('.own-pic')) gsap.fromTo('.own-wrap', { rotation: -4, y: 30 }, { rotation: 3, y: -20, ease: 'none', scrollTrigger: { trigger: '.own', start: 'top bottom', end: 'bottom top', scrub: true } });

  // ---------- footer: the coastline draws itself in ----------
  const coast = $$('.ft-island path');
  if (coast.length && window.DrawSVGPlugin) {
    gsap.from(coast, { drawSVG: '0%', duration: 2.4, ease: 'power2.inOut', stagger: 0.12, scrollTrigger: { trigger: '.foot', start: 'top 80%', once: true } });
    gsap.from(['.ft-word', '.ft-mail', '.ft-links', '.ft-addr'], { opacity: 0, y: 20, duration: 0.9, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: '.foot', start: 'top 80%', once: true } });
  }

  // images that load late change the page height
  addEventListener('load', () => ScrollTrigger.refresh());
})();
