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
const revealTargets = document.querySelectorAll('.manifesto-grid, .feature-card, .cinema-content, .department-row, .field-grid, .newsletter-grid');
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
(function(){var tc=document.querySelector('.tc');if(!tc)return;var t0=Date.now();function p(n){return(n<10?'0':'')+n}
(function tick(){var ms=Date.now()-t0,s=Math.floor(ms/1000);tc.textContent=p(Math.floor(s/3600))+':'+p(Math.floor(s/60)%60)+':'+p(s%60)+':'+p(Math.floor(ms*24/1000)%24);requestAnimationFrame(tick)})();})();
(function(){var b=document.querySelector('.poem-body');if(!b)return;document.querySelectorAll('.poem-switch button').forEach(function(x){x.addEventListener('click',function(){b.dataset.show=x.dataset.l;document.querySelectorAll('.poem-switch button').forEach(function(y){y.setAttribute('aria-pressed',y===x)})})})})();
