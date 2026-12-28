const say = text => window.riraSay ? window.riraSay(text) : text; // see lang.js
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.desktop-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', say(isOpen ? 'Close menu' : 'Open menu'));
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', say('Open menu'));
  });
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav?.classList.contains('open')) {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', say('Open menu'));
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
  note.textContent = say('Thank you. The newsletter form is a front-end demo; connect it to an email service to collect subscriptions.');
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

// Music: "One handful of sand". Off until asked for. If it is on, it goes on from the same
// moment on the next page of this visit. The homepage has its own button and the same keys.
(() => {
  const langs = document.querySelector('.site-header .langs');
  if (!langs) return;
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch {} }
  };
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'music-toggle';
  button.setAttribute('aria-label', 'Background music');
  button.innerHTML = '<svg viewBox="0 0 16 18" width="16" height="18" aria-hidden="true"><path d="M5.5 14.5V3l8-1.8v11.3M5.5 6.2l8-1.8"/><ellipse cx="3.6" cy="14.6" rx="2.1" ry="1.7"/><ellipse cx="11.6" cy="12.6" rx="2.1" ry="1.7"/></svg><i></i><i></i><i></i><i></i>';
  langs.before(button);

  let audio, on = store.get('rira-music') === '1', held = false; // held: another sound has the floor
  const paint = () => button.setAttribute('aria-pressed', String(on));
  const keepTime = () => { if (audio?.currentTime) store.set('rira-music-at', audio.currentTime); };
  function play() {
    if (!audio) {
      audio = new Audio();
      audio.loop = true;
      const at = Number(store.get('rira-music-at')) || 0;
      if (at) audio.addEventListener('loadedmetadata', () => { audio.currentTime = at; }, { once: true });
      audio.src = 'audio/one-handful-of-sand.m4a';
    }
    held = false;
    return audio.play();
  }
  function turn(state) {
    on = state;
    store.set('rira-music', on ? '1' : '0');
    paint();
    if (on) play().catch(error => { if (error.name !== 'AbortError') turn(false); });
    else { keepTime(); audio?.pause(); }
  }
  button.addEventListener('click', () => turn(!on));
  paint();

  // Browsers may refuse sound on a new page until it is touched: then the first touch brings it back.
  if (on) play().catch(() => {
    const wake = event => {
      if (!event.target.closest?.('.music-toggle') && on && !held) play().catch(() => {});
      ['click', 'keydown'].forEach(name => document.removeEventListener(name, wake, true));
    };
    ['click', 'keydown'].forEach(name => document.addEventListener(name, wake, true));
  });

  addEventListener('pagehide', () => { keepTime(); audio?.pause(); });
  addEventListener('pageshow', event => { if (event.persisted) { on = store.get('rira-music') === '1'; paint(); if (on) play().catch(() => {}); } });
  document.addEventListener('visibilitychange', () => {
    if (!on || held || !audio) return;
    if (document.hidden) { keepTime(); audio.pause(); } else audio.play().catch(() => {});
  });
  // A film, or a player inside the page, is heard alone.
  const yieldFloor = () => { if (on && audio) { turn(false); held = true; } };
  document.addEventListener('play', event => { if (event.target !== audio && !event.target.muted) yieldFloor(); }, true);
  addEventListener('blur', () => setTimeout(() => { if (document.activeElement?.tagName === 'IFRAME') yieldFloor(); }));
})();

// Visits are counted by GoatCounter, without cookies (see privacy.html).
addEventListener('load', () => {
  const s = document.createElement('script');
  s.async = true; s.src = 'https://gc.zgo.at/count.js'; s.dataset.goatcounter = 'https://rirastudio.goatcounter.com/count';
  document.head.append(s);
});
