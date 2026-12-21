const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.desktop-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open menu');
  });
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav?.classList.contains('open')) {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open menu');
    menuButton?.focus();
  }
});

const form = document.querySelector('#newsletter-form');
const note = document.querySelector('#form-note');
form?.addEventListener('submit', event => {
  event.preventDefault();
  const email = document.querySelector('#email');
  if (!email.checkValidity()) {
    email.reportValidity();
    return;
  }
  note.textContent = 'Thank you. The newsletter form is a front-end demo; connect it to an email service to collect subscriptions.';
  note.classList.add('submitted');
  form.reset();
});

// Small reveal effect, with reduced-motion support.
const revealTargets = document.querySelectorAll('.rv');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(target => {
    target.classList.add('reveal');
    observer.observe(target);
  });
}

// Essay index: image preview that follows the pointer (desktop only).
const peek = document.querySelector('.peek');
const peekImg = peek?.querySelector('img');
if (peek && window.matchMedia('(hover: hover) and (min-width: 761px)').matches) {
  document.querySelectorAll('.index-list a[data-img]').forEach(link => {
    link.addEventListener('mouseenter', () => { peekImg.src = link.dataset.img; peek.classList.add('on'); });
    link.addEventListener('mouseleave', () => peek.classList.remove('on'));
    link.addEventListener('mousemove', e => { peek.style.left = (e.clientX + 170) + 'px'; peek.style.top = e.clientY + 'px'; });
  });
}

// Fields strip: previous / next buttons and arrow keys.
const strip = document.querySelector('#fields-strip');
const stepStrip = dir => {
  const card = strip?.querySelector('.field');
  if (card) strip.scrollBy({ left: dir * (card.getBoundingClientRect().width + 18), behavior: 'smooth' });
};
document.querySelectorAll('.strip-nav button').forEach(b => b.addEventListener('click', () => stepStrip(Number(b.dataset.dir))));
strip?.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') { e.preventDefault(); stepStrip(1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); stepStrip(-1); }
});
strip?.setAttribute('tabindex', '0');

// Reading progress bar on essay pages.
const bar = document.querySelector('.progress');
if (bar) {
  const update = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
  };
  addEventListener('scroll', update, { passive: true });
  update();
}

// Left rail: mark the section currently in view.
const railLinks = document.querySelectorAll('.rail-nav a[data-sec]');
if (railLinks.length && 'IntersectionObserver' in window) {
  const byId = {};
  railLinks.forEach(a => { byId[a.dataset.sec] = a; });
  const setOn = id => railLinks.forEach(a => a.classList.toggle('on', a.dataset.sec === id));
  setOn('top');
  const secObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.dataset.sec || entry.target.id;
        if (byId[id]) setOn(id);
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('.stage, #essays, #cinema, #fields, #thinkers, #about, #letter').forEach(el => secObserver.observe(el));
}
