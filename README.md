# A7kili (أحكيلي)

Free, offline-first app that lets teachers and parents anywhere create short illustrated
educational stories and printable foldable mini-books in any language, then share them as PDF.

## Why
Teachers in low-connectivity, low-budget regions lack ready, culturally relevant reading material
in their own language. A7kili turns a topic + age + language into a story, activity page and
foldable booklet that prints on a normal A4 printer.

## MVP scope (v0.1)
1. Pick language (Arabic, French, English), age group and one of 5 topics.
2. Built-in stories (honesty, sharing, nature) in Arabic and French, fully editable.
3. Add pictures (upload or colouring-page generator).
4. Export 8-page one-sheet foldable PDF with the creator's logo.
5. Works offline after install (PWA).

## Deploy (free)
Netlify: Add new site > Import from Git > pick this repo > Build command empty, Publish directory `docs`. Every push to `main` updates the site.
GitHub Pages also works: Settings > Pages > `main` / `/docs`.

## Install on a phone
Open the site in Chrome (Android) and tap **Install app**, or on iPhone use Safari > Share > Add to Home Screen. It then works offline.

## Try it
Open `docs/index.html` in any browser, or use the GitHub Pages link once enabled (Settings > Pages > Branch `main`, folder `/docs`).

## Stack
Plain HTML/CSS/JS (no backend, no dependencies). PDF via the browser print dialog (A4 landscape). Deploy free on GitHub Pages.

## Roadmap
See docs/ROADMAP.md.

## License
MIT
