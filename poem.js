/* The reader's place in the poem: lights the passage being read, draws its figure, and moves the yellow point.
   Outside the poem the point rides down the margin as on every page. */
(() => {
  const root = document.documentElement, $ = s => document.querySelector(s);
  const point = $('.point'), svg = $('.stage svg'), reading = $('.reading');
  const stanzas = [...document.querySelectorAll('.stanza')];
  /* data-at: where the point stands in the figure (400 x 400), and its way while the passage is read */
  const figs = [...document.querySelectorAll('.fig')].map((el, i) => ({
    el, keep: !!el.querySelector('.keep'), way: el.dataset.at.split(' ').map(a => a.split(',').map(Number)), own: stanzas.filter(s => +s.dataset.f === i)
  }));
  root.classList.add('js');
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, clamp = v => Math.min(1, Math.max(0, v));
  let now = -1, q = 0, x, y, s, dx = 0, dy = 0, ds = 0, asked = false;
  const along = (way, p) => {
    const at = p * (way.length - 1), i = Math.min(way.length - 2, Math.floor(at));
    return way.length < 2 ? way[0] : [0, 1].map(k => way[i][k] + (way[i + 1][k] - way[i][k]) * (at - i));
  };
  const step = () => {
    const wide = innerWidth >= 800, h = innerHeight, eye = h * (wide ? .5 : .7), box = reading.getBoundingClientRect();
    let at = -1, p = 0;
    if (box.top < h * .45 && box.bottom > h * .8) {
      let best = 1e9;
      figs.forEach(({ own }, i) => {
        const top = own[0].getBoundingClientRect().top, bottom = own.at(-1).getBoundingClientRect().bottom, away = Math.max(top - eye, eye - bottom, 0);
        if (away < best) { best = away; at = i; const room = Math.min(h * .1, (bottom - top) * .3); p = clamp((eye + room - top) / (bottom - top + room)); }
      });
    }
    const changed = at !== now;
    if (changed) {
      figs.forEach(({ el, own }, i) => [el, ...own].forEach(e => e.classList.toggle('on', i === at)));
      if (at >= 0) q = p > .8 && now > at ? 1 : 0;
      now = at;
    }
    q = calm ? p : q + (p - q) * .09;
    let tx, ty, ts = 1;
    if (at < 0) {
      const big = wide ? 64 : 30, max = root.scrollHeight - h;
      tx = root.dir === 'rtl' ? 0 : root.clientWidth;
      ty = (wide ? 20 : 12) + big / 2 + (max > 0 ? clamp(scrollY / max) : 0) * (h - (wide ? 104 : 54));
    } else {
      figs[at].el.style.setProperty('--p', q.toFixed(4));
      const b = svg.getBoundingClientRect(), side = Math.min(b.width, b.height), [px, py] = along(figs[at].way, q);
      tx = b.left + (b.width - side) / 2 + (root.dir === 'rtl' || figs[at].keep ? px : 400 - px) / 400 * side;
      ty = b.top + (b.height - side) / 2 + py / 400 * side;
      ts = wide ? .34 : .46;
    }
    /* after a change the point travels from where it was; once there, it keeps exactly to its way */
    if (changed && x !== undefined && !calm) { dx = x - tx; dy = y - ty; ds = s - ts; }
    dx *= .915; dy *= .915; ds *= .915;
    x = tx + dx; y = ty + dy; s = ts + ds;
    point.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${s.toFixed(3)})`;
    asked = Math.abs(dx) + Math.abs(dy) > .3 || (at >= 0 && Math.abs(p - q) > .0008);
    if (asked) requestAnimationFrame(step);
  };
  const ask = () => { if (!asked) { asked = true; requestAnimationFrame(step); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  $('.langs').addEventListener('click', () => { now = -2; setTimeout(ask); });
  document.fonts.ready.then(ask);
  ask();
})();
