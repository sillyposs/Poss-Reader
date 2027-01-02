// Poss Reader: the shelf, the sheets and the menus.
import { importClipboard, fromPasteEvent, fromClipboardButton } from './paste.js';
import { toBlocks, takeTitle, splitChapters, wordsIn, moveFlags, placeFor, inNumberOrder } from './book.js';
import * as store from './store.js';
import { THEMES, FONTS, DEFAULTS, PRESETS, tidySettings, applyTheme, themeColours, themeSlot, onSystemChange, tintEdges } from './look.js';
import * as reader from './reader.js';
import { isApp, howToInstall, watchInstall, install } from './install.js';

export const VERSION = '1.5.0';
const WPM = 240;
const $ = (id) => document.getElementById(id);
const sheet = $('sheet'), ask = $('ask'), toastEl = $('toast');
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`);
const num = (n) => n.toLocaleString('en-GB');
const words = (n) => `${num(n)} ${n === 1 ? 'word' : 'words'}`;

/** Makes an element. Text is always added as text, never as HTML. */
function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k in el && k !== 'list' && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v);
  }
  el.append(...kids.flat().filter((x) => x != null && x !== false));
  return el;
}

let books = [], S = { ...DEFAULTS }, presets = [], lastBackup = 0;
let book = null, ch = null, token = 0;

let toastT;
function toast(msg, ms = 2600) {
  const t = toastEl;
  // Sits inside an open sheet, because a sheet covers everything outside it.
  (ask.open ? ask : sheet.open ? sheet : document.body).append(t);
  t.textContent = msg; t.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('on'), ms);
}
async function tryTo(fn) {
  try { await fn(); return true; } catch (e) {
    console.error(e);
    toast(e?.name === 'QuotaExceededError' ? 'This phone is out of storage, so that wasn’t saved.' : 'That couldn’t be saved. Close the app, open it again and retry.', 5000);
    return false;
  }
}
function confirmAsk(text, yes) {
  return new Promise((ok) => {
    let answer = false;
    ask.replaceChildren(h('p', {}, text),
      h('button', { class: 'btn', onclick: () => { answer = true; ask.close(); } }, yes),
      h('button', { class: 'btn soft', onclick: () => ask.close() }, 'Cancel'));
    ask.onclose = () => ok(answer);
    ask.showModal();
  });
}
let onSheetClose = null;
function openSheet(kind, title, body, done = 'Done', back = null) {
  sheet.className = kind;
  document.body.append(toastEl);
  sheet.replaceChildren(h('div', { class: 'head' }, h('h2', {}, title), h('button', { onclick: () => (back ? back() : sheet.close()) }, done)), ...body.filter(Boolean));
  sheet.scrollTop = 0;
  if (!sheet.open) sheet.showModal();
}
sheet.addEventListener('click', (e) => { if (e.target === sheet && e.clientY < sheet.getBoundingClientRect().top) sheet.close(); });
sheet.addEventListener('close', () => {
  document.body.append(toastEl);
  const f = onSheetClose; onSheetClose = null; f?.();
  if (!$('shelf').hidden) drawShelf();
});

// ---------- the shelf ----------
const CLOTH = ['#2f4a40', '#34415c', '#5b3a4a', '#6b4b26', '#3d4a2b'];
function cover(b) {
  const el = h('span', { class: 'cover' });
  if (b.cover) el.append(h('img', { src: b.cover, alt: '' }));
  else {
    el.style.background = CLOTH[[...b.id].reduce((n, c) => n + c.charCodeAt(0), 0) % CLOTH.length];
    el.append(h('span', { class: 'made' }, h('b', {}, b.title), h('i', {}, b.author || '')));
  }
  return el;
}
const total = (b) => b.chapters.reduce((n, c) => n + c.words, 0);
function progress(b) {
  const at = b.chapters.findIndex((c) => c.id === b.place?.ch);
  if (at < 0) return 0;
  const before = b.chapters.slice(0, at).reduce((n, c) => n + c.words, 0);
  return total(b) ? (before + (b.place.f || 0) * b.chapters[at].words) / total(b) : 0;
}
const nameOf = (b, c) => c.title || c.subtitle || `Chapter ${b.chapters.indexOf(c) + 1}`;

const PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const pencil = () => { const i = h('i', { class: 'pen' }); i.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4.500L16.500 4a2 2 0 0 1 3 0l.5.5a2 2 0 0 1 0 3L8.500 19z"/></svg>'; return i; };
function statusOf(b) {
  const p = progress(b), cur = b.chapters.find((c) => c.id === b.place?.ch);
  return !b.chapters.length ? 'Empty' : p >= 1 ? 'Finished' : cur && b.readAt ? nameOf(b, cur) : 'Not started';
}
let hideInstall = true; // until the saved choice has been read
/** Steps for adding the app to this device, standing on a shelf. Null once it's installed or turned down. */
function installCard() {
  const kind = howToInstall();
  if (kind === 'none' || hideInstall) return null;
  const phone = kind === 'ios' || kind === 'android-menu' || /Android/.test(navigator.userAgent);
  const step = (...x) => h('li', {}, ...x), b = (t) => h('b', {}, t);
  const steps = {
    ios: [step('Tap ', b('Share'), ', the square with an arrow. If you can’t see it, open your browser’s menu first.'), step('Scroll down and tap ', b('Add to Home Screen'), '.'), step('Tap ', b('Add'), ', then open Poss Reader from its new icon.')],
    'android-menu': [step('Open your browser’s menu, usually three dots or lines.'), step('Tap ', b('Add to Home screen'), ' or ', b('Install app'), '.')],
    'mac-safari': [step('In the menu bar, choose ', b('File'), ', then ', b('Add to Dock'), '.'), step('Click ', b('Add'), ', then open Poss Reader from the Dock.')],
  }[kind];
  // Apple gives an installed web app its own storage. Elsewhere it shares the browser's.
  const apart = kind === 'ios' || kind === 'mac-safari';
  const why = !apart ? 'It opens full screen like any other app, and works with no signal.'
    : books.length ? 'The app keeps its own shelf, so your books here won’t move by themselves. Back up in Settings first, then restore the backup in the app.'
      : 'Do this before adding a book. The app opens full screen and keeps its own shelf, separate from this one.';
  const no = async () => { hideInstall = true; store.setKV('noinstall', 1).catch(() => {}); drawShelf(); };
  return h('div', { class: 'card' }, h('h2', {}, phone ? 'Add Poss Reader to your Home Screen' : 'Install Poss Reader on your computer'), h('p', {}, why),
    steps ? h('ol', {}, steps) : h('button', { class: 'btn', onclick: async () => { await install().catch(() => {}); drawShelf(); } }, 'Install'),
    h('button', { class: 'btn soft', onclick: no }, steps ? 'Carry on in the browser' : 'Not now'));
}
/** A bookcase that fills the screen: books on the top shelves, bare shelves below. */
function drawShelf() {
  const W = document.documentElement.clientWidth;
  // Installed on an iPhone, the page can be told it's shorter than the screen, which leaves a bare strip at the bottom.
  const full = navigator.standalone && isApp() ? (W > window.innerHeight ? Math.min(screen.width, screen.height) : Math.max(screen.width, screen.height)) : 0;
  const H = Math.max(window.innerHeight, full);
  $('shelf').style.minHeight = `${H}px`;
  const n = books.length, slots = n + 1;
  const cols = W < 600 ? (slots <= 2 ? 2 : 3) : Math.max(3, Math.min(7, Math.floor((W - 60) / 178)));
  const side = W < 600 ? (cols === 2 ? 36 : 28) : 52, gap = W < 600 ? (cols === 2 ? 28 : 15) : 34;
  const w = Math.min(150, Math.floor((W - 2 * side - (cols - 1) * gap) / cols));
  const grid = { gridTemplateColumns: `repeat(${cols}, ${w}px)`, columnGap: `${gap}px` };
  const bookH = Math.round(w * 1.6);
  const list = [...books].sort((a, b) => (b.readAt || b.added) - (a.readAt || a.added));
  const tiers = [];
  const tier = (stand, labels, h0) => {
    const plank = h('div', { class: 'plank' });
    if (labels.length) { const l = h('div', { class: 'labels' }, labels); Object.assign(l.style, grid); plank.append(l); }
    stand.style[labels.length || stand.classList.contains('bare') || !stand.querySelector('.card') ? 'height' : 'minHeight'] = `${h0}px`;
    tiers.push(h('div', { class: 'tier' }, stand, plank));
  };
  const card = installCard();
  if (!n && card) tier(h('div', { class: 'stand' }, card), [], 290);
  else if (!n) {
    const s = h('div', { class: 'stand' }, h('div', { class: 'card' }, h('h2', {}, 'Your shelf is ready'),
      h('p', {}, 'Add your book, then upload its chapters or paste them in. Everything stays on this device.'),
      h('button', { class: 'btn', onclick: () => editBook() }, 'Add a book')));
    tier(s, [], 290);
  } else {
    const add = h('button', { class: 'addbook', onclick: () => editBook() });
    add.innerHTML = PLUS;
    add.append(h('span', {}, 'Add a book'));
    const things = [...list, null];
    for (let i = 0; i < things.length; i += cols) {
      const row = things.slice(i, i + cols);
      const stand = h('div', { class: 'stand' }, row.map((b) => (b ? h('div', { class: 'book' },
        h('button', { class: 'open', 'aria-label': b.chapters.length ? `Read ${b.title}` : `Add chapters to ${b.title}`, onclick: () => (b.chapters.length ? read(b) : bookSheet(b)) }, cover(b))) : add)));
      Object.assign(stand.style, grid);
      tier(stand, row.filter(Boolean).map((b) => {
        const bar = h('i'); bar.style.width = `${Math.round(progress(b) * 100)}%`;
        return h('button', { class: 'edit', 'aria-label': `Edit ${b.title}. ${statusOf(b)}`, onclick: () => bookSheet(b) }, h('span', { class: 'tag' }, h('span', { class: 'tagrow' }, h('b', {}, statusOf(b)), pencil()), h('span', { class: 'prog' }, bar)));
      }), bookH + 30);
    }
  }
  if (n && card) tier(h('div', { class: 'stand' }, card), [], bookH + 30);
  const box = $('books');
  box.style.height = '';
  box.replaceChildren(...tiers);
  // Bare shelves down to the bottom of the screen. The last one may run off the edge, like a real bookcase.
  const each = bookH + 30 + 62, top = document.querySelector('.crown').offsetHeight;
  const room = H - top - box.offsetHeight, filled = tiers.length;
  for (let y = 0; y < room; y += each) tier(h('div', { class: 'stand bare' }), [], bookH + 30);
  if (room > 0) { box.style.height = `${H - top}px`; box.append(...tiers.slice(filled)); }
}

// ---------- book details ----------
async function shrink(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const k = Math.min(1, 1600 / img.naturalHeight, 1600 / img.naturalWidth);
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
    const g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(img, 0, 0, c.width, c.height);
    return { data: c.toDataURL('image/jpeg', 0.88), ratio: img.naturalHeight / img.naturalWidth };
  } finally { URL.revokeObjectURL(url); }
}
function editBook(b) {
  const title = h('input', { type: 'text', value: b?.title || '', maxlength: '200', autocomplete: 'off' });
  const author = h('input', { type: 'text', value: b?.author || books.at(-1)?.author || '', maxlength: '120', autocomplete: 'off' });
  let pic = b?.cover || null;
  const id = b?.id || uid();
  const holder = h('div'), note = h('p', { class: 'note' });
  holder.style.flex = 'none';
  const side = h('div');
  const show = () => {
    holder.replaceChildren(cover({ id, title: title.value || 'Title', author: author.value, cover: pic }));
    side.replaceChildren(h('button', { class: 'btn soft', onclick: () => file.click() }, pic ? 'Change cover' : 'Choose a cover'),
      ...(pic ? [h('button', { class: 'btn soft', onclick: () => { pic = null; note.textContent = ''; show(); } }, 'Remove cover')] : []));
  };
  const file = h('input', { type: 'file', accept: 'image/*', hidden: true, onchange: async () => {
    const f = file.files[0]; file.value = '';
    if (!f) return;
    try {
      const r = await shrink(f);
      pic = r.data;
      note.textContent = Math.abs(r.ratio - 1.6) > 0.04 ? 'This image isn’t the 1.6 to 1 shape KDP recommends, so its edges are trimmed on the shelf.' : '';
      show();
    } catch { note.textContent = 'That image couldn’t be opened. Try a JPEG or PNG.'; }
  } });
  title.oninput = author.oninput = () => { if (!pic) show(); };
  show();
  const save = async () => {
    if (!title.value.trim()) { note.textContent = 'Give the book a title first.'; title.focus(); return; }
    const fresh = b || { id, chapters: [], added: Date.now(), place: null, flags: [] };
    const next = { ...fresh, title: title.value.trim(), author: author.value.trim(), cover: pic, changed: Date.now() };
    if (!(await tryTo(() => store.putBook(next)))) return;
    Object.assign(fresh, next);
    if (!b) { books.push(fresh); navigator.storage?.persist?.().catch(() => {}); }
    bookSheet(fresh);
  };
  openSheet('tall', b ? 'Title and cover' : 'Add a book', [
    h('div', { class: 'coverrow' }, holder, side), file, note,
    h('label', { class: 'field' }, h('span', {}, 'Title'), title),
    h('label', { class: 'field' }, h('span', {}, 'Author'), author),
    h('button', { class: 'btn', onclick: save }, b ? 'Save' : 'Add book'),
  ], 'Cancel', b ? () => bookSheet(b) : null);
}
async function saveOrder(b, list) {
  const at = Date.now();
  if (!(await tryTo(() => store.saveBook({ ...b, chapters: list, changed: at })))) return false;
  b.chapters = list; b.changed = at;
  return true;
}
const GRIP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9h14M5 15h14"/></svg>';
const CHEVRON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
/** The list of chapters. Each can be opened, or dragged by its handle. */
function chapterList(b) {
  const ul = h('ul', { class: 'list chapters' });
  const move = async (from, to, focus) => {
    const list = [...b.chapters], [c] = list.splice(from, 1);
    list.splice(to, 0, c);
    if (to !== from && (await saveOrder(b, list))) { if (focus) toast(`${nameOf(b, c)} is now ${to + 1} of ${list.length}`); }
    const y = sheet.scrollTop;
    bookSheet(b);
    sheet.scrollTop = y;
    if (focus) sheet.querySelectorAll('.grip')[to]?.focus();
  };
  b.chapters.forEach((c, i) => {
    const li = h('li');
    const go = h('button', { class: 'go', onclick: () => chapterSheet(b, c) }, h('span', {}, h('b', {}, nameOf(b, c)), h('small', {}, [c.title && c.subtitle, words(c.words)].filter(Boolean).join(', '))));
    go.insertAdjacentHTML('beforeend', CHEVRON);
    const grip = h('button', { class: 'grip', 'aria-label': `Move ${nameOf(b, c)}. Drag, or use the up and down arrow keys.`, onkeydown: (e) => {
      const to = i + (e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0);
      if (to === i || to < 0 || to >= b.chapters.length) return;
      e.preventDefault(); move(i, to, true);
    } });
    grip.innerHTML = GRIP;
    grip.addEventListener('pointerdown', (e) => { if (e.isPrimary && !e.button && b.chapters.length > 1) dragRow(e, ul, li, i, move); });
    li.append(grip, go);
    ul.append(li);
  });
  return ul;
}
/** Carries a row under the finger while the others step aside, scrolling the list near its edges. */
function dragRow(e, ul, li, from, move) {
  const grip = e.currentTarget, rows = [...ul.children], boxes = rows.map((r) => ({ top: r.offsetTop, h: r.offsetHeight }));
  const startY = e.clientY, startScroll = sheet.scrollTop, mine = boxes[from];
  let y = startY, to = from, live = true;
  e.preventDefault();
  grip.setPointerCapture(e.pointerId);
  ul.classList.add('moving'); li.classList.add('held');
  const draw = () => {
    const end = boxes[boxes.length - 1];
    const dy = Math.max(boxes[0].top - mine.top, Math.min(end.top + end.h - mine.top - mine.h, y - startY + sheet.scrollTop - startScroll));
    const top = mine.top + dy, bottom = top + mine.h;
    to = from;
    boxes.forEach((x, i) => {
      const mid = x.top + x.h / 2;
      if (i > from && bottom > mid) to = Math.max(to, i);
      if (i < from && top < mid) to = Math.min(to, i);
    });
    li.style.transform = `translateY(${dy}px)`;
    rows.forEach((r, i) => { if (r !== li) r.style.transform = i > from && i <= to ? `translateY(${-mine.h}px)` : i < from && i >= to ? `translateY(${mine.h}px)` : ''; });
  };
  const roll = () => {
    if (!live) return;
    const box = sheet.getBoundingClientRect(), up = box.top + 110 - y, down = y - (Math.min(box.bottom, innerHeight) - 70);
    if (up > 0) sheet.scrollTop -= Math.min(12, up / 5); else if (down > 0) sheet.scrollTop += Math.min(12, down / 5);
    draw();
    requestAnimationFrame(roll);
  };
  const stop = (drop) => {
    if (!live) return;
    live = false;
    ul.classList.remove('moving'); li.classList.remove('held');
    for (const r of rows) r.style.transform = '';
    if (drop && to !== from) move(from, to);
  };
  grip.onpointermove = (ev) => { if (ev.pointerId === e.pointerId) y = ev.clientY; };
  grip.onpointerup = (ev) => { if (ev.pointerId === e.pointerId) { y = ev.clientY; draw(); stop(true); } };
  grip.onpointercancel = () => stop(false);
  roll();
}
function bookSheet(b) {
  const n = b.chapters.length, sorted = inNumberOrder(b.chapters);
  openSheet('tall', b.title, [
    h('p', { class: 'note' }, n ? `${n} ${n === 1 ? 'chapter' : 'chapters'}, ${words(total(b))}. About ${num(Math.max(1, Math.round(total(b) / 275)))} pages as a paperback. ${n > 1 ? 'Tap a chapter to rename it or replace its text, or drag the handle to move it.' : 'Tap the chapter to rename it or replace its text.'}` : 'No chapters yet. Upload a file or paste in some text to begin.'),
    sorted && h('button', { class: 'btn soft sort', onclick: async () => { if (await saveOrder(b, sorted)) { bookSheet(b); toast('Chapters are in number order'); } } }, 'Put chapters in number order'),
    chapterList(b),
    h('button', { class: 'btn', onclick: () => pasteSheet(b) }, 'Add a chapter'),
    b.flags?.length ? h('button', { class: 'btn soft', onclick: () => marksSheet(b, () => bookSheet(b)) }, `Marked words (${b.flags.length})`) : null,
    h('button', { class: 'btn soft', onclick: () => editBook(b) }, 'Title and cover'),
    h('button', { class: 'btn soft', onclick: async () => {
      if (!(await confirmAsk(`Delete “${b.title}” and all its chapters from this device? This can’t be undone.`, 'Delete book'))) return;
      if (!(await tryTo(() => store.deleteBook(b)))) return;
      books = books.filter((x) => x !== b); sheet.close(); toast('Book deleted');
    } }, 'Delete book'),
  ]);
}
function chapterSheet(b, c) {
  const title = h('input', { type: 'text', value: c.title, maxlength: '200' });
  const sub = h('input', { type: 'text', value: c.subtitle, maxlength: '200' });
  const at = b.chapters.indexOf(c);
  const pos = h('select', {}, b.chapters.map((x, i) => h('option', { value: String(i) }, `${i + 1} of ${b.chapters.length}`)));
  pos.value = String(at);
  openSheet('tall', nameOf(b, c), [
    h('button', { class: 'btn', onclick: () => pasteSheet(b, c) }, 'Replace the text'),
    h('p', { class: 'note' }, 'Upload or paste a new version. The chapter keeps its place in the book, and your marked words move with it.'),
    h('label', { class: 'field' }, h('span', {}, 'Title'), title),
    h('label', { class: 'field' }, h('span', {}, 'Second line, if there is one'), sub),
    h('label', { class: 'field' }, h('span', {}, 'Position in the book'), pos),
    h('button', { class: 'btn soft', onclick: async () => {
      const list = b.chapters.filter((x) => x !== c);
      const next = { ...c, title: title.value.trim(), subtitle: sub.value.trim() };
      list.splice(+pos.value, 0, next);
      if (await tryTo(() => store.saveBook({ ...b, chapters: list, changed: Date.now() }))) { b.chapters = list; b.changed = Date.now(); bookSheet(b); }
    } }, 'Save title and position'),
    h('button', { class: 'btn soft', onclick: () => { sheet.close(); read(b, c); } }, 'Read from here'),
    h('button', { class: 'btn soft', onclick: async () => {
      if (!(await confirmAsk(`Delete “${nameOf(b, c)}” from this device? This can’t be undone.`, 'Delete chapter'))) return;
      const list = b.chapters.filter((x) => x !== c), place = b.place?.ch === c.id ? null : b.place, flags = (b.flags || []).filter((f) => f.ch !== c.id);
      if (await tryTo(() => store.saveBook({ ...b, chapters: list, place, flags, changed: Date.now() }, [], [c.id]))) { Object.assign(b, { chapters: list, place, flags, changed: Date.now() }); bookSheet(b); }
    } }, 'Delete chapter'),
  ], 'Back', () => bookSheet(b));
}

// ---------- pasting ----------
function pasteSheet(b, c) {
  const status = h('p', { class: 'note', 'aria-live': 'polite' });
  let busy = false;
  const upload = async (f) => {
    if (busy || !f) return;
    busy = true; status.className = 'note'; status.textContent = `Opening ${f.name}…`;
    try {
      const { openFile, FileError } = await import('./files.js');
      try {
        const got = await openFile(f, (x) => { status.textContent = `Opening ${f.name}… ${Math.round(x * 100)}%`; });
        if (!wordsIn(got.blocks)) status.textContent = 'No words were found in that file.';
        else if (box.isConnected) checkSheet(b, c, got.blocks, { sourceApp: got.kind, notes: [], warn: got.notes, parts: got.parts });
      } catch (e) {
        if (!(e instanceof FileError)) { console.error(e); throw e; }
        status.textContent = e.message; status.className = 'note bad';
      }
    } catch { status.textContent = 'That file couldn’t be opened. Try again, or copy and paste the text instead.'; status.className = 'note bad'; }
    busy = false;
  };
  const picker = h('input', { type: 'file', hidden: true, accept: '.docx,.epub,.pdf,.txt,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/epub+zip,application/pdf,text/plain', onchange: () => { const f = picker.files[0]; picker.value = ''; upload(f); } });
  const take = async (content) => {
    if (busy) return;
    if (!content || (!content.html.trim() && !content.text.trim())) { status.textContent = 'Nothing came through. Copy the chapter in Google Docs, then try again.'; return; }
    busy = true; status.textContent = 'Reading the text…';
    try {
      const m = await importClipboard(content, (f) => { status.textContent = `Reading the text… ${Math.round(f * 100)}%`; });
      const blocks = toBlocks(m.paragraphs);
      if (!wordsIn(blocks)) status.textContent = 'No words came through. Copy the chapter again, then retry.';
      else if (box.isConnected) checkSheet(b, c, blocks, m);
    } catch (e) { console.error(e); status.textContent = 'That text couldn’t be read. Copy it again, then retry.'; }
    busy = false;
  };
  const box = h('div', { class: 'paste', contenteditable: 'true', role: 'textbox', 'aria-label': 'Paste your chapter here', spellcheck: 'false',
    onpaste: (e) => { e.preventDefault(); take(fromPasteEvent(e)); },
    onbeforeinput: (e) => { if (e.inputType !== 'insertFromPaste') e.preventDefault(); }, ondrop: (e) => e.preventDefault() });
  const button = navigator.clipboard?.read && h('button', { class: 'btn soft', onclick: async () => {
    let content;
    try { content = await fromClipboardButton(); } catch { status.textContent = 'Pasting wasn’t allowed. Tap Paste chapter again, then tap the small Paste bubble. Or use the box.'; return; }
    take(content);
  } }, 'Paste chapter');
  openSheet('tall', c ? `Replace ${nameOf(b, c)}` : 'Add a chapter', [
    h('button', { class: 'btn', onclick: () => picker.click() }, 'Upload a file'), picker,
    h('p', { class: 'note' }, c ? 'Word, EPUB, PDF or plain text.' : 'Word, EPUB, PDF or plain text. It can be one chapter or the whole book. Word and EPUB keep your formatting best.'),
    status,
    h('section', { class: 'sec' }, h('h3', {}, 'Or copy and paste'),
      h('p', { class: 'note' }, 'In Google Docs, open the chapter, choose Select all, then Copy. Italics, bold, centring and scene breaks come with it.'),
      button, box),
  ], 'Back', () => (c ? chapterSheet(b, c) : bookSheet(b)));
}
function peek(blocks) {
  const box = h('div', { class: 'peek', tabindex: '0', 'aria-label': 'Preview' });
  for (const x of blocks.filter((y) => y.t === 'p').slice(0, 8)) {
    const p = h('p');
    for (const [t, f] of x.r) { const s = h('span', {}, t); if (f.includes('i')) s.style.fontStyle = 'italic'; if (f.includes('b')) s.style.fontWeight = '700'; if (f.includes('u')) s.style.textDecoration = 'underline'; p.append(s); }
    if (x.a) p.style.textAlign = x.a;
    box.append(p);
  }
  return box;
}
function checkSheet(b, c, blocks, m) {
  const parts = c ? [takeTitle(blocks)] : m.parts || splitChapters(blocks).map(takeTitle);
  const warn = [...(m.warn || [])];
  if (m.sourceApp === 'plain-text') warn.push('Only plain text arrived, so italics and other formatting are missing. Copy it again from Google Docs to keep them.');
  if (m.notes.some((n) => n.code === 'images')) warn.push('Pictures were left out.');
  const notes = warn.map((w) => h('p', { class: 'note bad' }, w));
  // New chapters go where their number says, or at the end, unless told otherwise.
  const where = (title) => {
    if (c || !b.chapters.length) return null;
    const sel = h('select', {}, h('option', { value: '0' }, 'At the start'), b.chapters.map((x, i) => h('option', { value: String(i + 1) }, `${i === b.chapters.length - 1 ? 'At the end, after' : 'After'} ${nameOf(b, x)}`)));
    sel.value = String(placeFor(title, b.chapters));
    return sel;
  };
  const whereField = (sel, many) => sel && h('label', { class: 'field' }, h('span', {}, many ? 'Where they go in the book' : 'Where it goes in the book'), sel);
  const save = async (items, sel) => {
    const texts = items.map((x) => ({ id: x.id, blocks: x.blocks }));
    const metas = items.map((x) => ({ id: x.id, title: x.title, subtitle: x.subtitle, words: wordsIn(x.blocks) }));
    const list = c ? b.chapters.map((x) => (x === c ? metas[0] : x)) : [...b.chapters];
    if (!c) list.splice(sel ? +sel.value : list.length, 0, ...metas);
    const flags = c ? (b.flags || []).flatMap((f) => (f.ch === c.id ? moveFlags([f], items[0].blocks) : [f])) : b.flags || [];
    if (!(await tryTo(() => store.saveBook({ ...b, chapters: list, flags, changed: Date.now() }, texts)))) return;
    b.chapters = list; b.flags = flags; b.changed = Date.now();
    bookSheet(b);
    toast(c ? 'Chapter replaced' : items.length > 1 ? `${items.length} chapters added` : 'Chapter added');
  };
  const back = () => pasteSheet(b, c);
  const single = () => {
    const got = takeTitle(blocks);
    const title = h('input', { type: 'text', value: got.title || c?.title || '', maxlength: '200' });
    const sub = h('input', { type: 'text', value: got.title ? got.subtitle : c?.subtitle || '', maxlength: '200' });
    const cut = h('input', { type: 'checkbox', checked: true });
    const sel = where(got.title), holder = h('div');
    let chosen = false;
    sel?.addEventListener('change', () => { chosen = true; });
    title.addEventListener('input', () => { if (sel && !chosen) sel.value = String(placeFor(title.value, b.chapters)); });
    const body = () => (got.title && cut.checked ? got.blocks : blocks);
    const show = () => holder.replaceChildren(peek(body()));
    cut.onchange = () => { if (!cut.checked) { title.value = c?.title || ''; sub.value = c?.subtitle || ''; } else { title.value = got.title; sub.value = got.subtitle; } show(); };
    show();
    openSheet('tall', 'Check it over', [...notes,
      h('label', { class: 'field' }, h('span', {}, 'Title'), title),
      h('label', { class: 'field' }, h('span', {}, 'Second line, if there is one'), sub),
      got.title && h('label', { class: 'row' }, 'Take the title from the top of the text', cut),
      whereField(sel),
      h('p', { class: 'note' }, `${words(wordsIn(blocks))}. This is how it starts:`), holder,
      h('button', { class: 'btn', onclick: () => save([{ id: c?.id || uid(), title: title.value.trim(), subtitle: sub.value.trim(), blocks: body() }], sel) }, c ? 'Replace chapter' : 'Add chapter'),
      parts.length > 1 && h('button', { class: 'btn soft', onclick: several }, `Split into ${parts.length} chapters`),
    ], 'Back', back);
  };
  const several = () => {
    const items = parts.map((p) => ({ id: uid(), on: true, ...p })), sel = where(parts[0].title);
    const add = h('button', { class: 'btn', onclick: () => save(items.filter((x) => x.on), sel) });
    const count = () => { const n = items.filter((x) => x.on).length; add.disabled = !n; add.textContent = n === 1 ? 'Add 1 chapter' : `Add ${n} chapters`; };
    count();
    openSheet('tall', `${parts.length} chapters found`, [...notes,
      h('p', { class: 'note' }, 'Untick anything you don’t want, such as a copyright page.'),
      h('ul', { class: 'list picks' }, items.map((x) => h('li', {}, h('label', {},
        h('input', { type: 'checkbox', checked: true, onchange: (e) => { x.on = e.target.checked; count(); } }),
        h('span', {}, h('b', {}, x.title || 'Untitled'), h('small', {}, [x.subtitle, words(wordsIn(x.blocks))].filter(Boolean).join(', '))))))),
      whereField(sel, true), add, h('button', { class: 'btn soft', onclick: single }, 'Keep it as one chapter'),
    ], 'Back', back);
  };
  if (parts.length > 1) several(); else single();
}

// ---------- reading ----------
async function read(b, c, at) {
  book = b;
  toastEl.classList.remove('on');
  const target = c || b.chapters.find((x) => x.id === b.place?.ch) || b.chapters[0];
  $('shelf').hidden = true; $('reader').hidden = false; document.body.classList.remove('home'); tintEdges();
  menu(false);
  keepAwake();
  await show(target, at || (!c && b.place) || null);
  const seen = await store.getKV('tip').catch(() => 2);
  if (!(seen >= 2) && book) {
    $('tip').textContent = `${seen ? 'New: press' : 'Tap the right side to turn the page, the left to go back and the middle for the menu. Press'} and hold a word to mark it for later.`;
    $('tip').hidden = false;
    setTimeout(() => { $('tip').hidden = true; }, 7000);
    store.setKV('tip', 2).catch(() => {});
  }
}
async function show(c, at) {
  const mine = ++token;
  let text;
  try { text = await store.getText(c.id); } catch { toast('This chapter couldn’t be opened. Close the app and open it again.', 5000); return; }
  if (mine !== token) return;
  ch = c;
  flagBar(null);
  reader.setFlags(flagsHere());
  await reader.openChapter(c, text, S, at);
}
// ---------- marked words ----------
const flagsHere = () => (book?.flags || []).filter((f) => f.ch === ch?.id);
let marked = null, flagT;
function flagBar(f) {
  clearTimeout(flagT);
  marked = f;
  $('flagbar').hidden = !f;
  if (!f) return;
  $('tip').hidden = true;
  $('flagword').textContent = f.word;
  $('flagnote').textContent = f.note ? 'Edit note' : 'Add a note';
  flagT = setTimeout(() => flagBar(null), 6000);
}
async function saveFlags(b, flags) {
  const was = b.flags;
  b.flags = flags; b.changed = Date.now();
  const ok = await tryTo(() => store.putBook(b));
  if (!ok) b.flags = was;
  if (book === b && ch) reader.setFlags(flagsHere());
  return ok;
}
async function held(w) {
  const b = book;
  const old = flagsHere().find((f) => !f.lost && f.p === w.p && f.o < w.o + w.len && w.o < f.o + f.len);
  if (old) return flagBar(old);
  const f = { id: uid(), ch: ch.id, ...w, note: '', at: Date.now() };
  if (await saveFlags(b, [...(b.flags || []), f]) && book === b) flagBar(f);
}
function noteAsk(b, f, then) {
  const box = h('textarea', { maxlength: '1000', placeholder: 'What needs fixing?' });
  box.value = f.note;
  ask.replaceChildren(h('label', { class: 'field' }, h('span', {}, `Note for “${f.word}”`), box),
    h('button', { class: 'btn', onclick: async () => {
      if (await saveFlags(b, b.flags.map((x) => (x.id === f.id ? { ...x, note: box.value.trim() } : x)))) { ask.close(); then?.(); }
    } }, 'Save note'), h('button', { class: 'btn soft', onclick: () => ask.close() }, 'Cancel'));
  ask.onclose = null;
  ask.showModal();
  box.focus();
}
$('flagnote').onclick = () => { const f = marked; flagBar(null); if (f) noteAsk(book, f); };
$('flagoff').onclick = () => { const f = marked; flagBar(null); if (f) saveFlags(book, book.flags.filter((x) => x.id !== f.id)); };
const inOrder = (b) => b.chapters.map((c) => [c, (b.flags || []).filter((f) => f.ch === c.id).sort((x, y) => x.p - y.p || x.o - y.o)]).filter(([, l]) => l.length);
const TICK = '<i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg></i>';
function marksSheet(b, back) {
  const done = new Set();
  // Ticked marks go when the list is left, so a slip of the finger can be undone.
  const tidy = () => { if (done.size) { const gone = new Set(done); done.clear(); return saveFlags(b, b.flags.filter((f) => !gone.has(f.id))); } };
  const leave = async () => { onSheetClose = null; await tidy(); if (back) back(); else sheet.close(); };
  const groups = inOrder(b);
  const row = (c, f) => {
    const li = h('li');
    const tick = h('button', { class: 'tick', 'aria-label': `Fixed: ${f.word}`, 'aria-pressed': 'false', onclick: () => {
      const on = !done.has(f.id);
      if (on) done.add(f.id); else done.delete(f.id);
      tick.setAttribute('aria-pressed', String(on)); li.classList.toggle('done', on);
    } });
    tick.innerHTML = TICK;
    li.append(h('button', { class: 'go', 'aria-label': f.lost ? `Edit note for ${f.word}` : `Go to ${f.word}`, onclick: async () => {
      if (f.lost) return noteAsk(b, f, () => marksSheet(b, back));
      onSheetClose = null;
      await tidy();
      sheet.close(); read(b, c, { p: f.p, o: f.o });
    } }, h('p', {}, f.pre, h('b', {}, f.word), f.post), f.note ? h('p', { class: 'mine' }, f.note) : null,
    f.lost ? h('small', {}, 'This passage has changed since you marked it.') : null), tick);
    return li;
  };
  openSheet('tall marks', 'Marked words', [
    groups.length ? h('p', { class: 'note' }, 'Tap a passage to go to it. Tick it once it’s fixed in Google Docs, and it goes when you leave this list.') : h('p', { class: 'note' }, 'Nothing marked yet. While reading, press and hold a word to mark it.'),
    ...groups.flatMap(([c, l]) => [h('h3', { class: 'h3' }, nameOf(b, c)), h('ul', { class: 'list' }, l.map((f) => row(c, f)))]),
    groups.length ? h('button', { class: 'btn', onclick: () => copyMarks(b) }, 'Copy the list') : null,
  ], back ? 'Back' : 'Done', leave);
  onSheetClose = tidy;
}
async function copyMarks(b) {
  const text = inOrder(b).map(([c, l]) => `${nameOf(b, c)}\n${l.map((f) => `- ${f.word}${f.note ? `: ${f.note}` : ''}\n  …${(f.pre + f.word + f.post).trim()}…`).join('\n')}`).join('\n\n');
  try { await navigator.clipboard.writeText(text); toast('List copied'); } catch { toast('The list couldn’t be copied. Try again.'); }
}

function edge(dir) {
  const next = book.chapters[book.chapters.indexOf(ch) + dir];
  if (next) show(next, dir < 0 ? 'end' : null);
  else if (dir > 0) { if (S.mode === 'scroll') home(); else toast('That’s the end of the book'); }
}
let saveT;
function savePlace() {
  clearTimeout(saveT); saveT = 0;
  if (book) store.putBook(book).catch(() => {});
}
function moved(place, f) {
  if (!book || !ch) return;
  book.place = { ch: ch.id, ...place, f };
  book.readAt = Date.now();
  clearTimeout(saveT); saveT = setTimeout(savePlace, 500);
  drawFoot(f);
}
function minutesLeft(f) {
  const m = Math.ceil((ch.words * (1 - f)) / WPM);
  return m <= 1 ? 'About a minute left in chapter' : `${m} min left in chapter`;
}
function drawFoot(f) {
  const i = reader.info(), pct = `${Math.round(progress(book) * 100)}%`;
  $('foot').textContent = { none: '', time: f >= 1 ? 'End of chapter' : minutesLeft(f), page: i.scroll ? pct : `${i.page + 1} of ${i.pages}`, percent: pct }[S.footer] ?? '';
  $('foot').hidden = i.scroll;
  $('barTitle').textContent = nameOf(book, ch);
  const s = $('scrub');
  s.max = i.scroll ? 1000 : Math.max(1, i.pages - 1);
  s.disabled = !i.scroll && i.pages < 2;
  s.value = i.scroll ? f * 1000 : i.page;
  s.setAttribute('aria-valuetext', i.scroll ? `${Math.round(f * 100)}% of chapter` : `Page ${i.page + 1} of ${i.pages}`);
  $('where').textContent = i.scroll ? `${Math.round(f * 100)}% of this chapter, ${pct} of the book` : `Page ${i.page + 1} of ${i.pages}, ${pct} of the book`;
}
function menu(on) { if (on) flagBar(null); $('topbar').hidden = $('botbar').hidden = !on; if (on) $('tip').hidden = true; }
const menuOpen = () => !$('topbar').hidden;
/** A tap while the marked-word bar is showing just puts it away. */
const middle = () => { if (!$('flagbar').hidden) flagBar(null); else menu(!menuOpen()); };
function home() {
  token++;
  savePlace();
  flagBar(null);
  book = ch = null;
  $('reader').hidden = true; $('shelf').hidden = false; document.body.classList.add('home'); tintEdges();
  lock?.release().catch(() => {}); lock = null;
  drawShelf();
  window.scrollTo(0, 0);
  setTimeout(refresh, 300);
}
function contents() {
  const b = book;
  openSheet('', 'Contents', [h('button', { class: 'btn soft', onclick: () => marksSheet(b) }, b.flags?.length ? `Marked words (${b.flags.length})` : 'Marked words'),
    h('button', { class: 'btn soft', onclick: () => { home(); bookSheet(b); } }, 'Edit book or add chapters'), h('ul', { class: 'list' }, b.chapters.map((c) => h('li', { class: c === ch ? 'now' : '' },
    h('button', { class: 'go', 'aria-current': c === ch ? 'true' : null, onclick: () => { sheet.close(); menu(false); show(c, null); } }, h('b', {}, nameOf(b, c)), c.title && c.subtitle && h('small', {}, c.subtitle)))))]);
  sheet.querySelector('.now')?.scrollIntoView({ block: 'center' });
}
let lock = null;
async function keepAwake() {
  if (!S.awake || !book || document.hidden || !navigator.wakeLock) return;
  try {
    const l = await navigator.wakeLock.request('screen');
    if (!book || !S.awake) l.release(); else lock = l;
  } catch { /* low battery or not supported: the phone sleeps as usual */ }
}

// ---------- look ----------
let lookT;
function change(part, rebuild = true) {
  Object.assign(S, part);
  applyTheme(S);
  store.setKV('settings', { ...S }).catch(() => {});
  if (rebuild && book && ch) { clearTimeout(lookT); lookT = setTimeout(() => { if (book && ch) reader.redraw(ch, S); }, 40); }
}
function lookSheet() {
  if (menuOpen()) menu(false);
  const keep = sheet.open && sheet.classList.contains('look') ? sheet.scrollTop : 0;
  const pick = (key, options, rebuild = true, after = false) => {
    const box = h('div', { class: 'opt' });
    for (const [v, label, style] of options) {
      const btn = h('button', { 'aria-pressed': String(S[key] === v), onclick: () => {
        change({ [key]: v }, rebuild);
        for (const x of box.children) x.setAttribute('aria-pressed', String(x === btn));
        if (after) lookSheet();
      } }, label);
      if (style) Object.assign(btn.style, style);
      box.append(btn);
    }
    return box;
  };
  const slide = (label, key, min, max, step, rebuild = true) => h('label', { class: 'row' }, label, h('input', { type: 'range', min: String(min), max: String(max), step: String(step), value: String(S[key]), oninput: (e) => change({ [key]: +e.target.value }, rebuild) }));
  const flip = (label, key, rebuild, then) => h('label', { class: 'row' }, label, h('input', { type: 'checkbox', checked: S[key], onchange: (e) => { change({ [key]: e.target.checked }, rebuild); then?.(); } }));
  const sec = (title, ...kids) => h('section', { class: 'sec' }, h('h3', {}, title), ...kids);
  const themes = (slot) => h('div', {}, pick(slot, Object.keys(THEMES).map((id) => { const t = themeColours(S, id); return [id, THEMES[id].name, { background: t.bg, color: t.ink }]; }), false, true));
  const own = S[themeSlot(S)] === 'custom';
  const colour = (label, key) => h('label', { class: 'row' }, label, h('input', { type: 'color', value: S[key], oninput: (e) => change({ [key]: e.target.value }, false) }));
  const all = [...PRESETS, ...presets];
  openSheet('look', book ? 'Text and colours' : 'Settings', [
    h('div', { class: 'opt' }, all.map((p) => h('button', { onclick: () => { change({ ...p.s, shelf: S.shelf }); lookSheet(); toast(`${p.name} is on`); } }, p.name)),
      h('button', { onclick: savePreset }, 'Save this look'), presets.length ? h('button', { onclick: removePreset }, 'Remove a look') : null),
    sec('Colours',
      flip('Follow my phone’s light and dark mode', 'auto', false, lookSheet),
      ...(S.auto ? [h('span', { class: 'lab' }, 'In light mode'), themes('day'), h('span', { class: 'lab' }, 'In dark mode'), themes('night')] : [themes('day')]),
      own && colour('My page colour', 'customBg'), own && colour('My text colour', 'customInk'),
      slide('Dim further', 'dim', 0, 70, 1, false), slide('Warmth', 'warm', 0, 100, 1, false)),
    sec('Text',
      pick('font', Object.entries(FONTS).map(([id, [name, css]]) => [id, name, { fontFamily: css }])),
      slide('Size', 'size', 14, 36, 1), slide('Line spacing', 'line', 1.2, 2.2, 0.05), slide('Side margins', 'margin', 12, 72, 2), slide('Letter spacing', 'spacing', 0, 8, 1)),
    sec('Paragraphs',
      pick('para', [['indent', 'Indented'], ['spaced', 'Spaced apart'], ['written', 'As I wrote them']]),
      flip('Straight right edge', 'justify'), flip('Hyphenate long words', 'hyphens')),
    sec('Book view',
      flip('Dress pages like a paperback', 'book', false, () => { change({ justify: S.book, hyphens: S.book }); lookSheet(); }),
      S.book && flip('Drop cap to open a chapter', 'drop'), S.book && flip('First words in small capitals', 'caps'),
      S.book && h('span', { class: 'lab' }, 'Scene breaks'), S.book && pick('breaks', [['flourish', 'Flourish'], ['stars', 'Stars'], ['space', 'Space'], ['written', 'As I wrote them']]),
      S.book && S.drop && h('p', { class: 'note' }, 'A chapter that opens with a very short paragraph goes without the drop cap.')),
    sec('Reading',
      pick('mode', [['pages', 'Turn pages'], ['scroll', 'Scroll']], true, true),
      S.mode === 'pages' && h('span', { class: 'lab' }, 'Page turn'), S.mode === 'pages' && pick('turn', [['slide', 'Slide'], ['fade', 'Fade'], ['none', 'Instant']], true),
      S.mode === 'pages' && h('span', { class: 'lab' }, 'At the bottom of the page'), S.mode === 'pages' && pick('footer', [['none', 'Nothing'], ['time', 'Time left'], ['page', 'Page'], ['percent', 'Percent']]),
      navigator.wakeLock && flip('Keep the screen on while reading', 'awake', false, () => (S.awake ? keepAwake() : lock?.release().catch(() => {})))),
    !book && sec('Bookcase', pick('shelf', [['match', 'Match my colours'], ['oak', 'Oak'], ['walnut', 'Walnut'], ['painted', 'Painted']], false)),
    !book && backupPart(),
  ]);
  sheet.scrollTop = keep;
}
function savePreset() {
  const name = h('input', { type: 'text', maxlength: '24', value: '' });
  ask.replaceChildren(h('label', { class: 'field' }, h('span', {}, 'Name this look'), name),
    h('button', { class: 'btn', onclick: async () => {
      const n = name.value.trim();
      if (!n) return name.focus();
      const next = [...presets.filter((p) => p.name !== n), { name: n, s: { ...S } }];
      if (await tryTo(() => store.setKV('presets', next))) { presets = next; ask.close(); lookSheet(); }
    } }, 'Save look'), h('button', { class: 'btn soft', onclick: () => ask.close() }, 'Cancel'));
  ask.onclose = null;
  ask.showModal();
}
function removePreset() {
  ask.replaceChildren(h('p', {}, 'Which look should go?'), ...presets.map((p) => h('button', { class: 'btn soft', onclick: async () => {
    const next = presets.filter((x) => x !== p);
    if (await tryTo(() => store.setKV('presets', next))) { presets = next; ask.close(); lookSheet(); }
  } }, `Remove ${p.name}`)), h('button', { class: 'btn', onclick: () => ask.close() }, 'Keep them all'));
  ask.onclose = null;
  ask.showModal();
}

// ---------- backup ----------
function backupPart() {
  ready = null;
  const changed = books.some((b) => (b.changed || 0) > lastBackup);
  const when = lastBackup ? `Last backup: ${new Date(lastBackup).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}.${changed ? ' Your books have changed since.' : ''}` : 'You haven’t backed up yet.';
  const file = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: () => { const f = file.files[0]; file.value = ''; if (f) restore(f); } });
  return h('section', { class: 'sec' }, h('h3', {}, 'Backup'),
    h('p', { class: 'note' }, `Your books are stored only on this device. Deleting the app deletes them, so keep a backup in Files. ${when}`),
    books.length ? h('button', { class: 'btn', onclick: backup }, 'Back up') : null,
    h('button', { class: 'btn soft', onclick: () => file.click() }, 'Restore a backup'), file,
    howToInstall() !== 'none' && hideInstall ? h('button', { class: 'btn soft', onclick: () => { hideInstall = false; store.setKV('noinstall', 0).catch(() => {}); sheet.close(); } }, 'How to install the app') : null,
    h('p', { class: 'note' }, `Poss Reader ${VERSION}. Nothing you add is sent anywhere.`));
}
let ready = null;
async function backup(e) {
  const btn = e.currentTarget;
  // iPhones only allow sharing straight after a tap, so a slow first go asks for a second tap.
  if (!ready) {
    btn.disabled = true; btn.textContent = 'Preparing…';
    try {
      const texts = {};
      for (const b of books) for (const c of b.chapters) texts[c.id] = await store.getText(c.id);
      const json = JSON.stringify({ app: 'poss-reader', format: 1, made: Date.now(), settings: S, presets, books, texts });
      const d = new Date(), day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      ready = new File([json], `Poss Reader backup ${day}.json`, { type: 'application/json' });
    } catch { toast('The backup couldn’t be made. Close the app, open it again and retry.', 5000); }
    btn.disabled = false; btn.textContent = 'Back up';
    if (!ready) return;
  }
  const f = ready;
  try {
    if (navigator.canShare?.({ files: [f] }) && matchMedia('(pointer: coarse)').matches) await navigator.share({ files: [f] });
    else {
      const url = URL.createObjectURL(f);
      h('a', { href: url, download: f.name }).click();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    }
  } catch (err) {
    if (err?.name === 'NotAllowedError') { btn.textContent = 'Save the backup'; return; }
    ready = null;
    if (err?.name !== 'AbortError') toast('The backup couldn’t be saved. Try again.');
    return;
  }
  ready = null;
  lastBackup = Date.now();
  store.setKV('backup', lastBackup).catch(() => {});
  lookSheet();
  toast('Backup made');
}
const str = (v, n = 300) => (typeof v === 'string' ? v.slice(0, n) : '');
function checkBackup(d) {
  if (d?.app !== 'poss-reader' || d.format !== 1 || !Array.isArray(d.books) || !d.texts) throw new Error('not a backup');
  return d.books.map((b) => {
    const chapters = b.chapters.map((c) => {
      const blocks = d.texts[c.id];
      if (!Array.isArray(blocks)) throw new Error('missing chapter');
      const good = blocks.map((x) => (x.t === 'p' ? { ...x, r: x.r.map((r) => [String(r[0]), String(r[1])]) } : { t: x.t === 'rule' ? 'rule' : 'blank' }));
      return { meta: { id: String(c.id), title: str(c.title), subtitle: str(c.subtitle), words: wordsIn(good) }, blocks: good };
    });
    const p = b.place;
    return {
      book: {
        id: String(b.id), title: str(b.title) || 'Untitled', author: str(b.author), cover: /^data:image\/jpeg;base64,/.test(b.cover) ? b.cover : null,
        added: +b.added || Date.now(), readAt: +b.readAt || 0, changed: +b.changed || 0, chapters: chapters.map((c) => c.meta),
        flags: (Array.isArray(b.flags) ? b.flags : []).filter((f) => f && typeof f.word === 'string').map((f) => ({ id: str(f.id, 60) || uid(), ch: String(f.ch), p: +f.p || 0, o: +f.o || 0, len: str(f.word, 100).length, word: str(f.word, 100), pre: str(f.pre), post: str(f.post), note: str(f.note, 1000), at: +f.at || 0, lost: !!f.lost })),
        place: p ? { ch: String(p.ch), p: +p.p || 0, o: +p.o || 0, f: Math.min(1, Math.max(0, +p.f || 0)) } : null,
      },
      texts: chapters.map((c) => ({ id: c.meta.id, blocks: c.blocks })),
    };
  });
}
async function restore(file) {
  let d, got;
  try { d = JSON.parse(await file.text()); got = checkBackup(d); } catch { toast('That isn’t a Poss Reader backup, or it’s damaged.', 4000); return; }
  const same = got.filter((g) => books.some((b) => b.id === g.book.id));
  const names = same.map((g) => `“${g.book.title}”`).join(', ');
  if (same.length && !(await confirmAsk(`This replaces ${names} on this device with the version in the backup.`, 'Restore backup'))) return;
  const ok = await tryTo(async () => {
    for (const g of got) {
      const old = books.find((b) => b.id === g.book.id);
      const gone = old ? old.chapters.map((c) => c.id).filter((id) => !g.texts.some((t) => t.id === id)) : [];
      await store.saveBook(g.book, g.texts, gone);
      books = [...books.filter((b) => b.id !== g.book.id), g.book];
    }
    const names = new Set(presets.map((p) => p.name));
    presets = [...presets, ...(Array.isArray(d.presets) ? d.presets : []).filter((p) => p?.name && !names.has(p.name)).map((p) => ({ name: str(p.name, 24), s: tidySettings(p.s) }))];
    await store.setKV('presets', presets);
    change(tidySettings(d.settings), false);
  });
  if (ok) { sheet.close(); drawShelf(); toast(got.length === 1 ? 'Book restored' : `${got.length} books restored`); }
}

// ---------- updates ----------
let newer = false;
/** Shows a new version as soon as it's ready, but never in the middle of reading, adding or editing. */
function refresh() {
  if (newer && !book && !sheet.open && !ask.open) { newer = false; location.reload(); }
}
async function keepUpToDate() {
  const sw = navigator.serviceWorker;
  if (!sw) return;
  const had = !!sw.controller;
  let first = !had;
  sw.addEventListener('controllerchange', () => {
    if (first) { first = false; return; } // the very first visit, which is already up to date
    newer = true; refresh();
  });
  sheet.addEventListener('close', () => setTimeout(refresh, 300));
  ask.addEventListener('close', () => setTimeout(refresh, 300));
  try {
    const reg = await sw.register('sw.js', { updateViaCache: 'none' });
    reg.update().catch(() => {}); // some browsers put this check off for a while
    // An app left open in the background checks again when it's brought back.
    document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
    (await sw.ready).active?.postMessage('save-big');
  } catch { /* works as an ordinary page */ }
}

// ---------- start ----------
reader.initReader({ moved, edge, held, menuUp: menuOpen, menuOpen: () => menuOpen() || !$('flagbar').hidden, middle, nextName: () => { const n = book?.chapters[book.chapters.indexOf(ch) + 1]; return n ? nameOf(book, n) : ''; } });
$('homeLook').onclick = lookSheet;
$('toLook').onclick = lookSheet;
$('toContents').onclick = contents;
$('toShelf').onclick = home;
$('scrub').oninput = (e) => reader.jump(reader.info().scroll ? e.target.value / 1000 : +e.target.value);
document.addEventListener('keydown', (e) => {
  if (!book || sheet.open || ask.open || e.metaKey || e.ctrlKey || e.altKey) return;
  const onControl = e.target.closest?.('button,input');
  if (e.key === 'Escape') { if (menuOpen()) menu(false); else menu(true); return; }
  if (e.target.id === 'scrub' || (onControl && (e.key === ' ' || e.key === 'Enter'))) return;
  if (['ArrowRight', 'PageDown'].includes(e.key) || (e.key === ' ' && !e.shiftKey)) { e.preventDefault(); reader.turn(1); }
  else if (['ArrowLeft', 'PageUp'].includes(e.key) || e.key === ' ') { e.preventDefault(); reader.turn(-1); }
  else if (e.key === 'Enter') menu(!menuOpen());
});
let rt;
addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (book && ch) reader.resize(); else drawShelf(); }, 120); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (book) savePlace(); } else keepAwake(); });
addEventListener('pagehide', () => { if (book) savePlace(); });
onSystemChange(() => applyTheme(S));
let started = false;
watchInstall(() => { if (started && !$('shelf').hidden) drawShelf(); });

(async () => {
  applyTheme(S);
  try {
    const [b, s, p, l, no] = await Promise.all([store.allBooks(), store.getKV('settings'), store.getKV('presets'), store.getKV('backup'), store.getKV('noinstall')]);
    hideInstall = !!no;
    books = b; S = tidySettings(s); presets = p || []; lastBackup = l || 0;
  } catch (e) {
    console.error(e);
    $('books').replaceChildren(h('div', { class: 'none' }, h('h2', {}, 'Your shelf couldn’t be opened'), h('p', {}, 'Close the app fully and open it again. Private browsing can also cause this.')));
    return;
  }
  applyTheme(S);
  started = true;
  drawShelf();
  keepUpToDate();
})();
