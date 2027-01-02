# Poss Reader

A calm, full-screen reader for your own book. Add it to your iPhone Home Screen from Safari: Share, then Add to Home Screen.

- Upload Word, EPUB, PDF or plain text files, or paste from Google Docs, with italics, bold, centring and scene breaks kept.
- A full-page bookcase, chapter titles, themes, fonts and saved looks.
- Book view: drop caps, small capitals and scene-break ornaments, like a paperback.
- Press and hold a word to mark it, add a note, and work through the list later.
- Drag chapters into order, or sort them by number. Replace a chapter’s text without losing its place.
- Works with no signal. Books are stored only on the device and are never uploaded, so make a backup from Settings.

## Files

| File | What it does |
| --- | --- |
| `index.html`, `style.css` | The page and how it looks |
| `app.js` | Shelf, menus, pasting, backup |
| `reader.js` | Page layout, page turns, keeping your place |
| `book.js` | Turns pasted text into chapters and finds titles |
| `look.js` | Themes, fonts, settings |
| `install.js` | Spots the device, for the install steps |
| `store.js` | Saving on the device |
| `paste.js`, `files.js` | Paste and file reading, sharing code with Curly Quotes (built from `tools/`) |
| `pdf/` | Mozilla’s PDF.js 4.10.38, used for PDF uploads |
| `wood/` | The bookcase pictures, rendered in Blender by `tools/shelf.py` |
| `sw.js` | Offline use. Change `VERSION` here, and in `app.js`, with every update |

There is nothing to build: GitHub Pages serves these files as they are.

Fonts: Literata and Atkinson Hyperlegible, licences in `fonts/`.
