// Persian / English switch on lesson pages; the reader's choice is kept for the next lesson.
(() => {
  const body = document.querySelector('.poem-body');
  const buttons = document.querySelectorAll('.poem-switch button');
  if (!body || !buttons.length) return;
  const show = lang => {
    body.dataset.show = lang;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === lang)));
  };
  buttons.forEach(b => b.addEventListener('click', () => {
    show(b.dataset.l);
    try { localStorage.setItem('rira-lesson-lang', b.dataset.l); } catch {}
  }));
  try {
    const saved = localStorage.getItem('rira-lesson-lang');
    if (['both', 'fa', 'en'].includes(saved)) show(saved);
  } catch {}
})();
