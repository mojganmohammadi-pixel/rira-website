# RIRA — Journal of Art & Thought

A responsive, custom-coded editorial homepage built with plain HTML, CSS and JavaScript. English with Persian section descriptions.

## Files
- `index.html` — the homepage (sand; one self-contained file)
- `journal.html` — the journal: essays, cinema, photography, sound, thinkers, notebook
- `styles.css` — all styling
- `script.js` — mobile menu, newsletter form message, fade-in effect
- `favicon.svg` — browser tab icon
- `images/` — the four photos (the editor’s own images)

## Sections
Index of six fields, then: Essays, Cinema, Photography, Sound, Thinkers, Notebook, plus About and the newsletter.

## Persian text
Persian text is marked `lang="fa" dir="rtl"` and uses the Vazirmatn font, so punctuation stays on the correct side. When adding Persian, wrap it the same way; when adding English inside a Persian block, wrap that in `<span dir="ltr">`.

## Preview locally
Open `index.html` in a modern browser. Google Fonts need an internet connection.

## Still to do before publishing
- Connect the newsletter form in `script.js` to a mailing-list service. It does not store addresses yet.
- Replace sample essays and "coming soon" notes with real content.
- Publish the folder with any static host (Netlify, Vercel, GitHub Pages or Cloudflare Pages).
