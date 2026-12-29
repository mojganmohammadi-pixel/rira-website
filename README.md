# RIRA — Journal of Art & Thought

A responsive, custom-coded editorial homepage built with plain HTML, CSS and JavaScript. English, Persian, Italian and French.

## Files
- `index.html` — the homepage (sand; one self-contained file)
- `rira.html`, `rira.css`, `rira.js` — the journal’s opening page, reached from the homepage’s Journal door. Its four languages are all in the page (`lang="…"`), one shows at a time
- `journal.html` — the full journal with every list: essays, cinema, photography, sound, thinkers, notebook
- `styles.css` — all styling
- `script.js` — mobile menu, newsletter form message, fade-in effect
- `favicon.svg` — browser tab icon
- `images/` — the four photos (the editor’s own images)

## Sections
Index of six fields, then: Essays, Cinema, Photography, Sound, Thinkers, Notebook, plus About and the newsletter.

## Four languages
English, Persian, Italian and French, chosen in the header and remembered (`lang.js`, `lang.css`). A link can open one language: `studio.html?lang=it`.
- **Menus and main pages** (`journal`, `studio`, `school`, `archive`, marked `data-i18n="full"`) are written in English. The other three languages are in `i18n.js`, keyed by the exact English text: when English text changes, change its key there too.
- **Homepage**: its few sentences in four languages are in `TEXT` inside `index.html`.
- **Essays, poems, courses and lessons** hold Persian (`lang="fa" dir="rtl"`) and English (`lang="en"`) in the page; one shows at a time. In Italian and French they show English with a note until a translation exists.

## Preview locally
Open `index.html` in a modern browser. Google Fonts need an internet connection.

## Still to do before publishing
- Connect the newsletter form in `script.js` to a mailing-list service. It does not store addresses yet.
- Replace sample essays and "coming soon" notes with real content.
- Publish the folder with any static host (Netlify, Vercel, GitHub Pages or Cloudflare Pages).

## Essays in the journal design

The fifteen essay pages use `rira.css` + `essay.css` + `atlas.js` (languages, title, the yellow point). `<main class="two">` marks an essay in Persian and English, `<main class="two english">` one that exists only in English. Other pages that still use `styles.css` + `cinema.css` + `lang.js` keep the older look.

## Poems in the journal design

The thirteen poem pages add `poem.css` + `poem.js`. Each `.stanza` names the figure it belongs to (`data-f`); each `.fig` holds a line drawing and the way of the yellow point (`data-at`). Classes `draw`, `grow`, `turn`, `drift`, `come` and `go` follow the reading.
