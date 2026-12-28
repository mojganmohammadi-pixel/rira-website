/* The language of the site: English, Persian, Italian, French.
   Loaded in <head>, so that the page is never seen in the wrong language.
   Translations live in i18n.js. Texts that exist in Persian and English carry lang="fa" / lang="en"
   in the page itself, and lang.css shows one of them at a time. A link can open a page in one
   language: studio.html?lang=it */
(() => {
  const LANGS = ['en', 'fa', 'it', 'fr'], KEY = 'rira-lang', root = document.documentElement;
  let asked = new URLSearchParams(location.search).get('lang');
  let lang = 'en';
  try { lang = localStorage.getItem(KEY) || 'en'; } catch {}
  if (LANGS.includes(asked)) { lang = asked; keep(); }
  if (!LANGS.includes(lang)) lang = 'en';
  function keep() { try { localStorage.setItem(KEY, lang); } catch {} }
  function mark() { root.lang = lang; root.dir = lang === 'fa' ? 'rtl' : 'ltr'; }
  mark();
  if (lang !== 'en') { root.classList.add('lang-wait'); setTimeout(() => root.classList.remove('lang-wait'), 3000); }

  const norm = s => s.replace(/&amp;/g, '&').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
  let dict, names;
  function load() {
    dict = new Map(Object.entries(window.RIRA_I18N || {}).map(([k, v]) => [norm(k), v]));
    names = new Map((window.RIRA_NAMES || '').trim().split(/[|\n]/).map(p => p.split('=')).map(([k, v]) => [norm(k), v]));
  }
  const digits = n => lang === 'fa' ? n.replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]) : n;
  // "26 December 2026": in Persian, the date of the Persian calendar
  const MONTHS = 'january february march april may june july august september october november december'.split(' ');
  function date(key) {
    const m = key.match(/^(\d{1,2}) ([a-z]+) (20\d\d)$/), month = m ? MONTHS.indexOf(m[2]) : -1;
    if (month < 0) return null;
    return new Intl.DateTimeFormat({ fa: 'fa-IR-u-ca-persian', it: 'it-IT', fr: 'fr-FR' }[lang],
      { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).formatToParts(Date.UTC(+m[3], month, +m[1]))
      .filter(p => p.type !== 'era').map(p => p.value).join('').trim();
  }
  function find(text) {
    const key = norm(text);
    if (!key || lang === 'en') return null;
    const day = date(key);
    if (day) return day;
    const hit = dict.get(key);
    if (hit) return hit[LANGS.indexOf(lang) - 1];
    // "Essay 009" is kept as "Essay #", "Lesson 01 of 04" as "Lesson # of #"
    const nums = key.match(/\d+/g), form = nums && dict.get(key.replace(/\d+/g, '#'));
    if (form) return form[LANGS.indexOf(lang) - 1].replace(/#/g, () => digits(nums.shift()));
    return lang === 'fa' ? names.get(key) || null : null;
  }
  // Around a known text: arrows, a leading dot, "Previous: …", "Lesson 02: …"
  function say(text) {
    const whole = find(text);
    if (whole !== null) return text.match(/^\s*/)[0] + whole + text.match(/\s*$/)[0];
    const m = text.match(/^(\s*(?:[←·]\s*)?)(.*?)(\s*[↗→]?\s*)$/s);
    if (!m || !m[2]) return null;
    const body = find(m[2]);
    if (body !== null) return (lang === 'fa' ? m[1].replace('←', '→') : m[1]) + body + m[3];
    const from = m[2].match(/^from “(.+)”$/i), source = from && find(from[1]);
    if (source) return lang === 'fr' ? `Extrait de « ${source} »` : lang === 'it' ? `Da «${source}»` : `از «${source}»`;
    const p = m[2].match(/^(previous|next|lesson|also)( \d+)?: (.+)$/i);
    if (!p) {                                    // "Philosophy / Essay 009", "Farsi · English · 25 min read"
      const parts = m[2].split(/( [·/] )/), done = parts.map((s, i) => i % 2 ? s : find(s));
      return parts.length > 1 && !done.includes(null) ? m[1] + done.join('') + m[3] : null;
    }
    const head = find(p[1]), title = find(p[3]);
    return m[1] + head + (p[2] ? digits(p[2]) : '') + (lang === 'fr' ? ' : ' : ': ') + (title === null ? p[3] : title) + m[3];
  }
  window.riraSay = text => (dict && say(text)) || text;

  const undo = [];
  let english = false;
  function walk(el) {
    for (const node of [...el.childNodes]) {
      if (node.nodeType === 3) {
        const t = node.data.trim() && say(node.data);
        if (t) { const was = node.data; undo.push(() => { node.data = was; }); node.data = t; }
        continue;
      }
      if (node.nodeType !== 1 || node.lang || /^(SCRIPT|STYLE|NOSCRIPT|VIDEO)$/.test(node.tagName) || node.classList.contains('essay-body') || (english && node.tagName === 'ARTICLE')) continue;
      for (const a of ['aria-label', 'placeholder']) {
        const v = node.getAttribute(a), t = v && find(v);
        if (t) { undo.push(() => node.setAttribute(a, v)); node.setAttribute(a, t); }
      }
      const inner = node.childElementCount && node.innerHTML.length < 1500 ? find(node.innerHTML) : null;
      if (inner !== null) { const was = node.innerHTML; undo.push(() => { node.innerHTML = was; }); node.innerHTML = inner; }
      else walk(node);
    }
  }

  // Pages that are not yet in the chosen language say so, and show the text they have.
  const NOTE = {
    fa: ['این متن فعلاً فقط به انگلیسی است.', ''],
    it: ['Per ora questo testo si legge in inglese.', 'Per ora questo testo si legge in inglese e in persiano.'],
    fr: ['Pour l’instant, ce texte se lit en anglais.', 'Pour l’instant, ce texte se lit en anglais et en persan.']
  };
  function note(main) {
    if (lang === 'en' || main.dataset.i18n === 'full') return;
    const both = !!main.querySelector('[lang=fa]'), text = NOTE[lang][both ? 1 : 0];
    if (!text) return;
    const p = document.createElement('p');
    p.className = 'lang-note'; p.lang = lang; p.dir = root.dir; p.textContent = text;
    main.querySelector('.essay-head, .pp-head')?.append(p);
    main.lang = 'en'; main.dir = 'ltr';
  }

  // For search engines: each language a page really has is its own address (sitemap.xml lists them),
  // with its own title and description.
  const title = document.title;
  function head(main) {
    const meta = document.querySelector('meta[name=description]'), desc = meta && (meta.dataset.en ??= meta.content);
    const has = lang === 'en' || !main || main.dataset.i18n === 'full' || (lang === 'fa' && main.querySelector('[lang=fa]'));
    const said = riraSay(title), fa = lang === 'fa' && main;
    const name = fa && said === title && main.querySelector('.poem-fa-title, .pp-fa')?.textContent.trim();
    document.title = name ? `${name} — ریرا` : said;
    if (meta) {
      const own = fa && [...main.querySelectorAll('.poem-fa-sub, p[lang=fa], .poem-body [lang=fa], p')].map(p => p.textContent.trim()).find(t => /[\u0600-\u06ff]/.test(t) && t.length > 40);
      meta.content = own ? own.slice(0, 200) : desc;
    }
    let link = document.querySelector('link[rel=canonical]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.append(link); }
    link.href = 'https://rirastudio.art' + location.pathname + (asked === lang && lang !== 'en' && has ? '?lang=' + lang : '');
  }

  function apply() {
    while (undo.length) undo.pop()();
    mark();
    document.querySelector('.lang-note')?.remove();
    const main = document.querySelector('main');
    main?.removeAttribute('lang'); main?.removeAttribute('dir');
    // An English-only text stays wholly English in the Persian site; only what is around it changes.
    english = lang === 'fa' && main?.dataset.i18n !== 'full' && !main?.querySelector('[lang=fa]');
    if (lang !== 'en') walk(document.body);
    head(main);
    document.querySelectorAll('.poem-body').forEach(b => { b.dataset.show = lang === 'fa' ? 'fa' : 'en'; });
    if (main) note(main);
    document.querySelectorAll('.langs button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === lang)));
    root.classList.remove('lang-wait');
  }
  document.addEventListener('DOMContentLoaded', () => {
    load(); apply();
    document.querySelectorAll('.langs button').forEach(b => b.addEventListener('click', () => {
      lang = b.dataset.l; keep();
      if (asked) { history.replaceState(null, '', location.pathname + location.hash); asked = null; }
      apply();
    }));
  });
})();
