/* Language: one at a time, remembered under the same key as the rest of the site. */
(() => {
  const root = document.documentElement;
  const set = l => {
    root.lang = l; root.dir = l === 'fa' ? 'rtl' : 'ltr';
    document.querySelectorAll('.langs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
  };
  let lang = new URLSearchParams(location.search).get('lang');
  if (!lang) try { lang = localStorage.getItem('rira-lang'); } catch {}
  if (!['en', 'fa', 'it', 'fr'].includes(lang)) lang = 'en';
  set(lang);

  addEventListener('DOMContentLoaded', () => {
    set(lang);
    document.querySelector('.langs').addEventListener('click', e => {
      const l = e.target.dataset.l;
      if (!l) return;
      set(l); try { localStorage.setItem('rira-lang', l); } catch {}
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
