// The reading page: lays out one chapter as pages or as a scroll, and keeps
// the reader's place by character, so changing the text size never loses it.
import { isBreak, blanksAreSpacing, around, textOf } from './book.js';
import { FONTS } from './look.js';

const $ = (id) => document.getElementById(id);
const view = $('view'), flow = $('flow'), probe = $('safe');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

let S, blocks = [], els = [], W = 1, step = 1, page = 0, pages = 1, top = 0, busy = false;
let hooks = {};
export const initReader = (h) => { hooks = h; };
export const info = () => ({ page, pages, scroll: S?.mode === 'scroll' });

const TAG = { i: 'em', b: 'strong', u: 'u', s: 's', '^': 'sup', _: 'sub' };
function addRuns(el, runs) {
  for (const [text, f] of runs) {
    let at = el;
    for (const c of f || '') if (TAG[c]) at = at.appendChild(document.createElement(TAG[c]));
    text.split('\n').forEach((part, n) => {
      if (n) at.append(document.createElement('br'));
      if (part) at.append(part);
    });
  }
}

/** The opening words of a chapter, up to four or the first pause, for small capitals. */
function openingLength(b) {
  const m = /^(?:\S+\s+){0,3}\S+/.exec(textOf(b));
  if (!m) return 0;
  const stop = /[,.;:!?…—–](?=\s|$|[”’"])/.exec(m[0]);
  return stop ? stop.index : m[0].length;
}
function addOpening(el, b) {
  let left = openingLength(b);
  const caps = document.createElement('span');
  caps.className = 'caps';
  const first = [], rest = [];
  for (const [t, f] of b.r) {
    if (left > 0) first.push([t.slice(0, left), f]);
    if (t.length > left) rest.push([t.slice(Math.max(0, left)), f]);
    left -= t.length;
  }
  addRuns(caps, first);
  el.append(caps);
  addRuns(el, rest);
}

let opener = null;
function build(ch) {
  flow.replaceChildren();
  els = [];
  opener = null;
  flow.classList.toggle('bookish', S.book);
  if (ch.title || ch.subtitle) {
    const head = flow.appendChild(document.createElement('header'));
    if (ch.title) head.appendChild(document.createElement('h1')).textContent = ch.title;
    if (ch.subtitle) head.appendChild(document.createElement('p')).textContent = ch.subtitle;
    if (S.book && S.breaks === 'flourish') head.appendChild(document.createElement('i')).className = 'orn';
  }
  const written = S.para === 'written';
  const dropBlanks = !written && blanksAreSpacing(blocks);
  let fresh = true; // the next paragraph opens a scene, so it isn't indented
  blocks.forEach((b, i) => {
    if (b.t === 'blank') {
      const before = blocks[i - 1], after = blocks[i + 1];
      if (!written) {
        // Where every paragraph has an empty line after it, only two in a row mean a scene break.
        const second = before?.t === 'blank';
        if (dropBlanks ? !second || blocks[i - 2]?.t === 'blank' : second) return;
        const prev = second ? blocks[i - 2] : before;
        if ([prev, after].some((n) => n && n.t !== 'blank' && (isBreak(n) || n.h))) return;
      }
      const gap = flow.appendChild(document.createElement('div'));
      gap.className = 'gap';
      if (S.book && !written && S.breaks === 'flourish') { gap.className = 'gap big'; gap.appendChild(document.createElement('i')).className = 'orn'; }
      if (S.book && !written && S.breaks === 'stars') { gap.className = 'gap big'; gap.dataset.stars = '* * *'; }
      fresh = true;
      return;
    }
    const brk = isBreak(b);
    const el = document.createElement(b.h ? 'h2' : 'p');
    const opens = S.book && !opener && !brk && !b.h && !b.a && !els.some((e) => e.classList.contains('body'));
    if (b.t === 'rule') el.textContent = '* * *';
    else if (opens && S.caps) addOpening(el, b);
    else addRuns(el, b.r);
    if (opens) opener = el;
    if (!brk && !b.h) el.classList.add('body');
    // The author's own break stays in the page, so places still line up, but is drawn in the chosen style.
    if (brk) el.className = S.book && S.breaks !== 'written' ? `brk ${S.breaks}` : 'brk';
    else if (b.a) el.style.textAlign = b.a;
    if (b.l && !brk) el.style.marginInlineStart = `${b.l / 16}em`;
    if (!brk && !b.h && !b.a && (written ? b.i : S.para === 'indent' && !fresh)) el.classList.add('in');
    fresh = brk || !!b.h;
    el.dataset.i = i;
    flow.append(el);
    els.push(el);
  });
  const end = flow.appendChild(document.createElement('span'));
  end.id = 'end';
  if (S.mode === 'scroll') {
    const next = flow.appendChild(document.createElement('button'));
    next.className = 'nextch';
    next.textContent = hooks.nextName() ? `Next: ${hooks.nextName()}` : 'Back to the shelf';
    next.onclick = (e) => { e.stopPropagation(); hooks.edge(1); };
  }
}

function measure() {
  const cs = getComputedStyle(probe);
  const inT = parseFloat(cs.paddingTop) || 0, inB = parseFloat(cs.paddingBottom) || 0;
  const inL = parseFloat(cs.paddingLeft) || 0, inR = parseFloat(cs.paddingRight) || 0;
  W = view.clientWidth;
  const H = view.clientHeight;
  const lh = Math.round(S.size * S.line);
  const widest = Math.min(W, Math.round(S.size * 34));
  const m = Math.max(S.margin, Math.ceil(Math.max(inL, inR)) + 8, Math.round((W - widest) / 2));
  const st = flow.style;
  st.fontFamily = FONTS[S.font][1];
  st.fontSize = `${S.size}px`;
  st.lineHeight = `${lh}px`;
  st.letterSpacing = S.spacing ? `${S.spacing / 100}em` : '';
  st.textAlign = S.justify ? 'justify' : 'left';
  st.hyphens = st.webkitHyphens = S.hyphens ? 'auto' : 'manual';
  st.setProperty('--lh', `${lh}px`);
  st.setProperty('--fs', `${S.size}px`);
  flow.classList.toggle('spaced', S.para === 'spaced');
  view.classList.toggle('scroll', S.mode === 'scroll');
  st.transform = '';
  top = Math.max(inT + 10, 30);
  if (S.mode === 'scroll') {
    Object.assign(st, { left: '0', top: '0', width: 'auto', height: 'auto', columnWidth: 'auto', columnGap: '0', padding: `${top + lh}px ${m}px ${inB + lh * 4}px` });
    dropCap(lh);
    return;
  }
  const low = Math.max(inB, 12) + 24;
  const rows = Math.max(3, Math.floor((H - top - low) / lh));
  const colH = rows * lh;
  st.setProperty('--open', `${Math.round(rows * 0.18) * lh}px`);
  Object.assign(st, {
    left: `${m}px`, top: `${Math.round(top + (H - top - low - colH) / 2)}px`, width: `${W - 2 * m}px`, height: `${colH}px`,
    columnWidth: `${W - 2 * m}px`, columnGap: `${2 * m}px`, padding: '0',
  });
  step = W;
  dropCap(lh);
  const box = flow.getBoundingClientRect();
  pages = Math.max(1, Math.floor(($('end').getBoundingClientRect().left - box.left + 1) / step) + 1);
}

/** A drop cap needs three lines beside it. A shorter opening paragraph goes without. */
function dropCap(lh) {
  if (!opener) return;
  opener.classList.remove('drop');
  if (!S.drop || !/^[“‘"'(]?[\p{L}\p{N}]/u.test(opener.textContent)) return;
  const tall = [...opener.getClientRects()].reduce((n, r) => n + r.height, 0);
  if (tall >= lh * 2.9) opener.classList.add('drop');
}

// ---- marked words ----
let flags = [];
function paintFlags() {
  for (const m of flow.querySelectorAll('mark')) {
    const box = m.parentNode;
    m.replaceWith(...m.childNodes);
    box.normalize();
  }
  for (const f of flags) {
    const el = !f.lost && els.find((e) => +e.dataset.i === f.p);
    if (!el) continue;
    // A word can be part italic, so each piece of it is wrapped separately.
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), pieces = [];
    let n, at = 0;
    while ((n = walk.nextNode())) {
      const a = Math.max(0, f.o - at), z = Math.min(n.length, f.o + f.len - at);
      if (a < z) pieces.push([n, a, z]);
      at += n.length;
    }
    for (const [node, a, z] of pieces) {
      const r = document.createRange(), m = document.createElement('mark');
      r.setStart(node, a); r.setEnd(node, z);
      m.dataset.f = f.id;
      r.surroundContents(m);
    }
  }
}
export function setFlags(list) { flags = list; paintFlags(); }
/** The word under a finger. Worked out from the layout, as iPhones won't say when selecting is off. */
function wordAt(x, y) {
  const el = els.find((e) => !e.classList.contains('brk') && [...e.getClientRects()].some((r) => x >= r.left - 12 && x <= r.right + 12 && y >= r.top && y <= r.bottom));
  const text = el?.textContent;
  if (!text) return null;
  const mine = (r) => r.left >= -4 && r.left <= W;
  const before = (i) => {
    const r = pointAt(el, i);
    if (S.mode !== 'scroll' && !mine(r)) return r.left < 0;
    return r.bottom < y || (r.top <= y && r.right < x);
  };
  let lo = 0, hi = text.length - 1;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (before(mid)) lo = mid + 1; else hi = mid; }
  const isWord = (c) => c && /[\p{L}\p{N}\p{M}’'\-]/u.test(c);
  let at = lo;
  if (!isWord(text[at])) at = isWord(text[at - 1]) ? at - 1 : isWord(text[at + 1]) ? at + 1 : -1;
  if (at < 0) return null;
  let a = at, z = at + 1;
  while (isWord(text[a - 1])) a--;
  while (isWord(text[z])) z++;
  // Quote marks around a word aren't part of it.
  while (a < z && /[’'\-]/.test(text[a])) a++;
  while (z > a && /[’'\-]/.test(text[z - 1])) z--;
  if (a === z) return null;
  return { p: +el.dataset.i, o: a, len: z - a, word: text.slice(a, z), ...around(text, a, z - a) };
}

// ---- keeping the place ----
function pointAt(el, off) {
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let n, left = off, last = null;
  while ((n = walk.nextNode())) {
    last = n;
    if (left < n.length) break;
    left -= n.length;
  }
  n ||= last;
  if (!n) return el.getBoundingClientRect();
  const r = document.createRange();
  const at = Math.max(0, Math.min(left, n.length - 1));
  r.setStart(n, at); r.setEnd(n, at + 1);
  return r.getClientRects()[0] || el.getBoundingClientRect();
}
const pageOfRect = (r, x) => Math.floor((r.left - x + 1) / step);

function readPlace() {
  const x = flow.getBoundingClientRect().left;
  const scroll = S.mode === 'scroll';
  if (scroll ? view.scrollTop < 8 : page === 0) return { p: 0, o: 0 };
  const reached = scroll ? (r) => r.bottom > top + 4 : (r) => pageOfRect(r, x) >= page;
  for (const el of els) {
    const rects = el.getClientRects();
    if (!rects.length || !reached(rects[rects.length - 1])) continue;
    let lo = 0, hi = Math.max(0, el.textContent.length - 1);
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (reached(pointAt(el, mid))) hi = mid; else lo = mid + 1;
    }
    return { p: +el.dataset.i, o: lo };
  }
  return { p: Math.max(0, blocks.length - 1), o: 0 };
}

function goPlace(pl) {
  const scroll = S.mode === 'scroll';
  const el = (pl.p || pl.o) && (els.find((e) => +e.dataset.i >= pl.p) || els[els.length - 1]);
  if (!el) { page = 0; if (scroll) view.scrollTop = 0; else put(0); return; }
  const r = pointAt(el, +el.dataset.i === pl.p ? pl.o : 0);
  if (scroll) view.scrollTop += r.top - top - 2;
  else { page = clamp(pageOfRect(r, flow.getBoundingClientRect().left)); put(page); }
}
const clamp = (p) => Math.max(0, Math.min(pages - 1, p));

/** How far through the chapter, 0 to 1. */
function fraction() {
  if (S.mode === 'scroll') {
    const room = view.scrollHeight - view.clientHeight;
    return room > 4 ? Math.min(1, view.scrollTop / room) : 1;
  }
  return pages > 1 ? page / (pages - 1) : 1;
}

function put(p, dx = 0, ms = 0) {
  flow.style.transition = ms ? `transform ${ms}ms cubic-bezier(.22,.7,.3,1)` : 'none';
  flow.style.transform = `translate3d(${-p * step + dx}px,0,0)`;
}

let place = { p: 0, o: 0 };
function settled() {
  place = readPlace();
  hooks.moved(place, fraction());
}

// ---- opening and redrawing ----
export async function openChapter(ch, text, settings, at) {
  S = settings;
  blocks = text;
  await loadFont();
  view.style.opacity = '0';
  view.scrollTop = 0;
  build(ch);
  measure();
  if (at === 'end') {
    if (S.mode === 'scroll') view.scrollTop = view.scrollHeight;
    else { page = pages - 1; put(page); }
  } else goPlace(at || { p: 0, o: 0 });
  paintFlags();
  settled();
  requestAnimationFrame(() => {
    view.style.transition = S.turn === 'none' || calm.matches ? 'none' : 'opacity .22s';
    view.style.opacity = '1';
  });
}
async function loadFont() {
  const fam = FONTS[S.font][1].split(',')[0];
  try { await Promise.race([Promise.all(['', 'italic ', 'bold '].map((k) => document.fonts.load(`${k}20px ${fam}`))), wait(1500)]); } catch { /* falls back to the next font */ }
}
let round = 0;
/** Redraws after a settings change or a turn of the phone, holding the place. */
export async function redraw(ch, settings) {
  const mine = ++round, keep = place;
  S = settings;
  await loadFont();
  if (mine !== round) return;
  build(ch); measure(); goPlace(keep); paintFlags();
  hooks.moved(keep, fraction());
}
/** Re-measures without rebuilding, for a resize. */
export function resize() {
  if (!S || !els.length) return;
  const keep = place;
  measure(); goPlace(keep);
  hooks.moved(keep, fraction());
}

export function jump(v) {
  if (S.mode === 'scroll') view.scrollTop = v * (view.scrollHeight - view.clientHeight);
  else { page = clamp(v); put(page); settled(); }
}

export async function turn(dir) {
  if (busy) return;
  if (S.mode === 'scroll') {
    const room = view.scrollHeight - view.clientHeight;
    if (dir > 0 && view.scrollTop >= room - 4) return void hooks.edge(1);
    if (dir < 0 && view.scrollTop <= 4) return void hooks.edge(-1);
    view.scrollBy({ top: dir * (view.clientHeight - S.size * S.line * 3), behavior: calm.matches ? 'auto' : 'smooth' });
    return;
  }
  const to = page + dir;
  if (to < 0 || to >= pages) { put(page, 0, calm.matches ? 0 : 180); hooks.edge(dir); return; }
  const how = calm.matches ? 'none' : S.turn;
  busy = true;
  if (how === 'fade') {
    view.style.transition = 'opacity .13s'; view.style.opacity = '0';
    await wait(130);
    put(to);
    view.style.transition = 'opacity .2s'; view.style.opacity = '1';
  } else {
    put(to, 0, how === 'slide' ? 280 : 0);
  }
  page = to;
  busy = false;
  settled();
}

// ---- touch ----
let down = null, holdT;
const HOLD = 420;
view.addEventListener('contextmenu', (e) => e.preventDefault());
view.addEventListener('pointerdown', (e) => {
  clearTimeout(holdT);
  if (!e.isPrimary || e.button) { down = null; return; }
  const { clientX: x, clientY: y } = e;
  holdT = setTimeout(() => {
    if (!down || down.drag || busy || hooks.menuUp()) return;
    const w = wordAt(x, y);
    if (w) { down.held = true; hooks.held(w); }
  }, HOLD);
  down = { x: e.clientX, y: e.clientY, t: performance.now(), drag: false, menu: hooks.menuOpen() };
});
view.addEventListener('pointermove', (e) => {
  if (!down || !e.isPrimary || down.held) return;
  const dx = e.clientX - down.x;
  if (Math.hypot(dx, e.clientY - down.y) > 8) clearTimeout(holdT);
  if (S.mode === 'scroll') return;
  if (!down.drag && Math.abs(dx) > 8) { down.drag = true; try { view.setPointerCapture(e.pointerId); } catch { /* already lifted */ } }
  if (down.drag && !busy && S.turn === 'slide' && !calm.matches) {
    const edge = (dx > 0 && page === 0) || (dx < 0 && page === pages - 1);
    put(page, edge ? dx * 0.25 : dx);
  }
});
view.addEventListener('pointerup', (e) => {
  const d = down;
  down = null;
  clearTimeout(holdT);
  if (!d || !e.isPrimary || d.held) return;
  const dx = e.clientX - d.x, dy = e.clientY - d.y, ms = performance.now() - d.t;
  if (d.drag) {
    if (Math.abs(dx) > Math.min(70, W * 0.18) || (Math.abs(dx) > 24 && ms < 260)) turn(dx < 0 ? 1 : -1);
    else put(page, 0, S.turn === 'slide' && !calm.matches ? 180 : 0);
    return;
  }
  if (Math.hypot(dx, dy) > 10 || ms > 600 || e.target.closest('button')) return;
  if (d.menu || S.mode === 'scroll') return hooks.middle();
  const x = e.clientX / W;
  if (x < 0.3) turn(-1); else if (x > 0.7) turn(1); else hooks.middle();
});
view.addEventListener('pointercancel', () => {
  clearTimeout(holdT);
  if (down?.drag) put(page);
  down = null;
});
let st;
view.addEventListener('scroll', () => {
  if (S?.mode !== 'scroll') return;
  clearTimeout(st);
  st = setTimeout(() => { if (S.mode === 'scroll' && !document.body.classList.contains('home')) settled(); }, 140);
}, { passive: true });

