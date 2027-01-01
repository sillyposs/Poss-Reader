# Poss Reader

A calm, full-screen reader for your own book. Add it to your iPhone Home Screen from Safari: Share, then Add to Home Screen.

- Paste chapters from Google Docs with italics, bold, centring and scene breaks kept.
- A shelf with covers, chapter titles, themes, fonts and saved looks.
- Works with no signal. Books are stored only on the device and are never uploaded, so make a backup from Settings.

## Files

| File | What it does |
| --- | --- |
| `index.html`, `style.css` | The page and how it looks |
| `app.js` | Shelf, menus, pasting, backup |
| `reader.js` | Page layout, page turns, keeping your place |
| `book.js` | Turns pasted text into chapters and finds titles |
| `look.js` | Themes, fonts, settings |
| `store.js` | Saving on the device |
| `paste.js` | Paste engine shared with Curly Quotes (built file) |
| `sw.js` | Offline use. Change `VERSION` here, and in `app.js`, with every update |

There is nothing to build: GitHub Pages serves these files as they are.

Fonts: Literata and Atkinson Hyperlegible, licences in `fonts/`.
