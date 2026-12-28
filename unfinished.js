/* The Unfinished Archive. Language: one at a time, under the same key as the rest of the site (see lang.js). */
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const titles = {
    en: document.title, fa: 'آرشیوِ ناتمام — ریرا',
    it: 'L’archivio incompiuto — RIRA', fr: 'L’archive inachevée — RIRA'
  };
  const keep = l => { try { localStorage.setItem('rira-lang', l); } catch {} };
  const set = l => {
    document.title = titles[l];
    root.lang = l; root.dir = l === 'fa' ? 'rtl' : 'ltr';
    document.querySelectorAll('.langs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
  };
  const asked = new URLSearchParams(location.search).get('lang');
  let lang = asked in titles ? asked : null;
  if (lang) keep(lang); else try { lang = localStorage.getItem('rira-lang'); } catch {}
  if (!(lang in titles)) lang = window.RIRA_FIRST || 'en';
  set(lang);
  const own = document.createElement('link');
  own.rel = 'canonical';
  own.href = 'https://rirastudio.art/unfinished-archive.html' + (asked === lang && lang !== 'en' ? '?lang=' + lang : '');
  document.head.append(own);

  addEventListener('DOMContentLoaded', () => {
    set(lang);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const film = document.querySelector('.film'), reels = film.querySelectorAll('.reel');
    const turn = document.querySelector('.turn'), page = turn.querySelector('.page'), fold = turn.querySelector('.fold');
    const clamp = v => Math.min(1, Math.max(0, v));

    /* The corner is folded along the line between (w-a, h) and (w, h-b); the flap is its mirror image. */
    const lift = t => {
      const w = turn.clientWidth, h = turn.clientHeight, a = w * (.12 + .5 * t), b = h * (.09 + .4 * t);
      const k = 2 * a * b / (a * a + b * b), x = w - k * b, y = h - k * a, r = (v, m) => v / m * 100 + '%';
      page.style.clipPath = `polygon(0 0,100% 0,100% ${r(h - b, h)},${r(w - a, w)} 100%,0 100%)`;
      fold.style.setProperty('--flap', `polygon(${r(w - a, w)} 100%,100% ${r(h - b, h)},${r(x, w)} ${r(y, h)})`);
      // the shade runs from the crease (dark) to the tip (light)
      const angle = Math.atan2(y - h, x - w) * 180 / Math.PI + 90, long = Math.abs(w * Math.sin(angle * Math.PI / 180)) + Math.abs(h * Math.cos(angle * Math.PI / 180));
      const along = (px, py) => 50 + ((px - w / 2) * Math.sin(angle * Math.PI / 180) - (py - h / 2) * Math.cos(angle * Math.PI / 180)) / long * 100;
      const c = along(w - a, h), e = along(x, y), at = p => (c + (e - c) * p).toFixed(1) + '%';
      fold.style.setProperty('--shade', `linear-gradient(${angle.toFixed(1)}deg,#a9a18f ${at(0)},#e9e4d8 ${at(.14)},#f7f4ec ${at(.3)},#e2dccd ${at(.62)},#cfc8b6 ${at(1)})`);
    };
    let waiting = false;
    const move = () => {
      waiting = false;
      const h = innerHeight, max = root.scrollHeight - h;
      root.style.setProperty('--at', max > 0 ? clamp(scrollY / max) : 0);
      if (still) { lift(.8); return; }
      const f = film.getBoundingClientRect(), p = clamp((h * .8 - f.top) / (f.height + h * .6));
      reels[0].style.setProperty('--slide', p.toFixed(4));
      reels[1].style.setProperty('--slide', (1 - p).toFixed(4));
      const t = turn.getBoundingClientRect();
      lift(clamp((h - t.top - t.height * .45) / (h * .55)));
    };
    const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(move); } };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    document.querySelector('.langs').addEventListener('click', e => {
      const l = e.target.dataset.l;
      if (l) { set(l); keep(l); move(); }
    });
    const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); seen.unobserve(e.target); } }), { threshold: .35 });
    document.querySelectorAll('.sketches figure').forEach(f => seen.observe(f));
    move();
  });
})();
