# Słownik Kaszubski

Słownik polsko-kaszubski (Polish ⇄ Kashubian dictionary) — a fast, minimal web
app with diacritic-insensitive live search over ~7,300 words.

**Live site:** https://yuto19910826.github.io/slownik-kaszubski/

## Stack

- Next.js (App Router) exported as a fully static site (`output: "export"`)
- Client-side search + localStorage favourites — no server needed
- Data in `data/dictionary.json`

## Develop

```bash
npm install
npm run dev        # http://localhost:3000/slownik-kaszubski
```

## Deploy / update the live site

```bash
./deploy.sh
```

This rebuilds and publishes to the `gh-pages` branch. To add words, edit
`data/dictionary.json` (same shape as existing entries) and run `./deploy.sh`.

## Data & licence

Dictionary data is extracted from **Wikisłownik / Wiktionary** (pl.wiktionary.org),
available under **CC BY-SA 4.0**. Attribution is shown in the site footer.
