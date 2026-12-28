/* Language: one at a time, remembered under the same key as the rest of the site (see lang.js). */
(() => {
  const root = document.documentElement;
  const titles = {
    en: document.title,
    fa: 'ریرا — نشریهٔ مستقل فلسفه، هنر و سینما',
    it: 'RIRA — Rivista indipendente di filosofia, arte e cinema',
    fr: 'RIRA — Revue indépendante de philosophie, d’art et de cinéma'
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
  if (!(lang in titles)) lang = 'en';
  set(lang);
  const own = document.createElement('link');
  own.rel = 'canonical';
  own.href = 'https://rirastudio.art/rira.html' + (asked === lang && lang !== 'en' ? '?lang=' + lang : '');
  document.head.append(own);

  addEventListener('DOMContentLoaded', () => {
    set(lang);
    document.querySelector('.langs').addEventListener('click', e => {
      const l = e.target.dataset.l;
      if (!l) return;
      set(l); keep(l);
      move();
    });

    /* The yellow point travels down the margin; each thinker's name widens as it rises into view. */
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const names = [...document.querySelectorAll('.names li')];
    let asked = false;
    const move = () => {
      asked = false;
      const h = innerHeight, max = root.scrollHeight - h;
      root.style.setProperty('--at', max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0);
      if (still) return;
      for (const n of names) {
        const p = (h - n.getBoundingClientRect().top) / (h * .62);
        n.style.setProperty('--open', Math.min(1, Math.max(0, p)).toFixed(3));
      }
    };
    const ask = () => { if (!asked) { asked = true; requestAnimationFrame(move); } };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    move();
  });
})();
