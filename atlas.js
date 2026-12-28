/* Film Atlas: four languages, one at a time, remembered under the same key as the rest of the site (see lang.js). */
(() => {
  const root = document.documentElement, d = root.dataset,
    titles = { en: document.title, fa: d.titleFa, it: d.titleIt, fr: d.titleFr };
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
  own.href = 'https://rirastudio.art' + location.pathname + (asked === lang && lang !== 'en' ? '?lang=' + lang : '');
  document.head.append(own);
  addEventListener('DOMContentLoaded', () => {
    set(lang);
    document.querySelector('.langs').addEventListener('click', e => {
      const l = e.target.dataset.l;
      if (l) { set(l); keep(l); }
    });
    /* the point travels down the margin with the reader */
    let waiting = false;
    const move = () => {
      waiting = false;
      const max = root.scrollHeight - innerHeight;
      root.style.setProperty('--at', max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0);
    };
    const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(move); } };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    move();
  });
})();
