/* The reader's place in the poem: lights one stanza, draws its figure, and moves the yellow point.
   Outside the poem the point rides down the margin as on every page. */
(() => {
  const root = document.documentElement, $ = (s, el = document) => el.querySelector(s);
  const point = $('.point'), svg = $('.stage svg'), reading = $('.reading');
  const stanzas = [...document.querySelectorAll('.stanza')], figs = [...document.querySelectorAll('.fig')];
  root.classList.add('js');
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* where the point stands in each figure (400 x 400), and how it goes on while the stanza is read (p from 0 to 1) */
  const place = [
    () => [67.6, 270.4],
    p => [67.6 + 92 * p, 270.4 - 49 * p],
    () => [88, 310],
    () => [212, 202],
    () => [285, 92],
    () => [200, 200],
    p => [96 + 26 * p, 200],
    p => [340 - 140 * p, 110 + 90 * p]
  ];
  let now = -1, x, y, s = 1, asked = false;
  const look = () => {
    const wide = innerWidth >= 800, eye = innerHeight * (wide ? .5 : .7), box = reading.getBoundingClientRect();
    const inside = box.top < innerHeight * .45 && box.bottom > innerHeight * .8;
    let at = -1, p = 0;
    if (inside) {
      let best = 1e9;
      stanzas.forEach((el, i) => {
        const r = el.getBoundingClientRect(), away = Math.max(r.top - eye, eye - r.bottom, 0);
        if (away < best) { best = away; at = i; p = Math.min(1, Math.max(0, (eye + innerHeight * .1 - r.top) / (r.height + innerHeight * .2))); }
      });
    }
    if (at !== now) {
      [stanzas, figs].forEach(all => all.forEach((el, i) => el.classList.toggle('on', i === at)));
      now = at;
    }
    if (at >= 0) figs[at].style.setProperty('--p', p.toFixed(3));
    const big = wide ? 64 : 30, max = root.scrollHeight - innerHeight, read = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    if (at < 0) {
      const room = document.documentElement.clientWidth;
      return [root.dir === 'rtl' ? 0 : room, (wide ? 20 : 12) + big / 2 + read * (innerHeight - (wide ? 104 : 54)), 1];
    }
    const b = svg.getBoundingClientRect(), side = Math.min(b.width, b.height), [px, py] = place[at](p);
    const cx = root.dir === 'rtl' ? px : 400 - px;
    return [b.left + (b.width - side) / 2 + cx / 400 * side, b.top + (b.height - side) / 2 + py / 400 * side, wide ? .34 : .46];
  };
  const step = () => {
    const [tx, ty, ts] = look();
    if (x === undefined || calm) { x = tx; y = ty; s = ts; }
    x += (tx - x) * .085; y += (ty - y) * .085; s += (ts - s) * .085;
    point.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${s.toFixed(3)})`;
    asked = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(ts - s) * 50 > .3;
    if (asked) requestAnimationFrame(step);
  };
  const ask = () => { if (!asked) { asked = true; requestAnimationFrame(step); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  document.querySelector('.langs').addEventListener('click', () => setTimeout(ask));
  document.fonts.ready.then(ask);
  ask();
})();
