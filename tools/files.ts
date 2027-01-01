// Opens Word, EPUB, PDF and plain text files and turns each into the app's own blocks.
// Loaded only when a file is chosen. Everything happens on the device.
import { importClipboard } from '../jupenut/jupenut/src/lib/paste-import';
import { openDocx } from '../jupenut/jupenut/src/engine/docx/read';
import { readZip, extract } from '../jupenut/jupenut/src/engine/docx/zip';
// @ts-ignore: plain JavaScript, shared with the rest of the app
import { toBlocks, splitChapters, takeTitle, wordsIn, textOf } from './book.js';

export class FileError extends Error {}
type Part = { title: string; subtitle: string; blocks: any[] };
export type Opened = { kind: 'docx' | 'epub' | 'pdf' | 'txt'; parts: Part[]; blocks: any[]; notes: string[] };
type Progress = (fraction: number) => void;

export async function openFile(file: File, progress: Progress = () => {}): Promise<Opened> {
  if (file.size > 150 * 1024 * 1024) throw new FileError('That file is over 150 MB, which is too big to open here.');
  const bytes = new Uint8Array(await file.arrayBuffer());
  const name = file.name.toLowerCase();
  const head = new TextDecoder('latin1').decode(bytes.subarray(0, 1024));
  if (head.includes('%PDF-')) return openPdf(bytes, progress);
  if (/\.(mobi|azw3?|kfx|prc)$/.test(name)) throw new FileError('Kindle files can’t be opened here. Use the Word or EPUB version instead.');
  if (name.endsWith('.txt') || name.endsWith('.md')) return openText(bytes);
  if (head.startsWith('PK') && (name.endsWith('.epub') || head.includes('application/epub+zip'))) return openEpub(bytes, progress);
  if (name.endsWith('.pdf') || name.endsWith('.epub')) throw new FileError('That file is damaged, or isn’t what its name says. Try downloading it again.');
  let m;
  try { m = (await openDocx(bytes, file.name)).manuscript; } catch (e) {
    throw new FileError(/doesn’t look like a Word file/.test((e as Error).message) ? 'That type of file can’t be opened here. Use Word (.docx), EPUB, PDF or plain text.' : (e as Error).message);
  }
  const body = m.paragraphs.filter((p) => p.part !== 'footnote' && p.part !== 'endnote');
  const notes: string[] = [];
  if (body.length < m.paragraphs.length) notes.push('Footnotes were left out.');
  if (m.notes.some((n) => n.code === 'tracked')) notes.push('This file has tracked changes. Accept or reject them in Word first for the cleanest text.');
  const blocks = toBlocks(body);
  return { kind: 'docx', blocks, parts: splitChapters(blocks).map(takeTitle), notes };
}

async function openText(bytes: Uint8Array): Promise<Opened> {
  let text: string;
  try { text = new TextDecoder('utf-8', { fatal: true }).decode(bytes); } catch { text = new TextDecoder('windows-1252').decode(bytes); }
  const blocks = toBlocks((await importClipboard({ html: '', text })).paragraphs);
  return { kind: 'txt', blocks, parts: splitChapters(blocks).map(takeTitle), notes: ['Plain text files don’t hold italics or other formatting.'] };
}

// ---------- EPUB ----------
const LOCKED = 'This book is locked with copy protection, so it can’t be opened here. Use the original file you made it from.';
function resolve(base: string, href: string): string {
  const out = base.split('/').slice(0, -1);
  let path = href.split('#')[0]!.split('?')[0]!;
  try { path = decodeURIComponent(path); } catch { /* used as written */ }
  for (const bit of path.split('/')) { if (bit === '..') out.pop(); else if (bit && bit !== '.') out.push(bit); }
  return out.join('/');
}
const all = (root: Document | Element, tag: string): Element[] => [...root.getElementsByTagNameNS('*', tag)];

async function openEpub(bytes: Uint8Array, progress: Progress): Promise<Opened> {
  let zip: ReturnType<typeof readZip>;
  try { zip = readZip(bytes); } catch { throw new FileError('This EPUB is damaged and can’t be opened. Try downloading it again.'); }
  const read = async (path: string): Promise<string | null> => {
    const e = zip.entries.find((x) => x.name === path) ?? zip.entries.find((x) => x.name.toLowerCase() === path.toLowerCase());
    return e ? new TextDecoder().decode(await extract(zip, e)) : null;
  };
  const xml = (s: string | null) => new DOMParser().parseFromString(s ?? '<x/>', 'application/xml');
  const opfPath = all(xml(await read('META-INF/container.xml')), 'rootfile')[0]?.getAttribute('full-path');
  const opf = opfPath ? await read(opfPath) : null;
  if (!opfPath || !opf) throw new FileError('This EPUB is missing its contents, so it can’t be opened.');
  const pack = xml(opf);
  const items = new Map(all(pack, 'item').map((i) => [i.getAttribute('id'), { path: resolve(opfPath, i.getAttribute('href') ?? ''), type: i.getAttribute('media-type') ?? '', props: i.getAttribute('properties') ?? '' }]));
  const spineEl = all(pack, 'spine')[0];
  const spine = all(pack, 'itemref').filter((r) => r.getAttribute('linear') !== 'no').map((r) => items.get(r.getAttribute('idref'))).filter((i): i is NonNullable<typeof i> => !!i);

  // Scrambled fonts are normal. Scrambled chapters mean copy protection.
  const scrambled = new Set(all(xml(await read('META-INF/encryption.xml')), 'CipherReference').map((c) => resolve('', c.getAttribute('URI') ?? '')));
  if (spine.some((i) => scrambled.has(i.path))) throw new FileError(LOCKED);

  // Chapter names from the book's own contents list, for chapters whose title is a picture.
  const names = new Map<string, string>();
  const nav = [...items.values()].find((i) => i.props.split(' ').includes('nav'));
  const ncx = items.get(spineEl?.getAttribute('toc') ?? '') ?? [...items.values()].find((i) => i.type === 'application/x-dtbncx+xml');
  const note = (path: string, label: string) => { const t = label.replace(/\s+/g, ' ').trim(); if (t && !names.has(path)) names.set(path, t); };
  if (nav) {
    const d = xml(await read(nav.path));
    const toc = all(d, 'nav').find((n) => /toc/.test(n.getAttribute('epub:type') ?? n.getAttribute('role') ?? '')) ?? all(d, 'nav')[0];
    if (toc) for (const a of all(toc, 'a')) note(resolve(nav.path, a.getAttribute('href') ?? ''), a.textContent ?? '');
  }
  if (!names.size && ncx) {
    for (const p of all(xml(await read(ncx.path)), 'navPoint')) note(resolve(ncx.path, all(p, 'content')[0]?.getAttribute('src') ?? ''), all(p, 'text')[0]?.textContent ?? '');
  }

  const css = new Map<string, string>();
  const parts: Part[] = [];
  const everything: any[] = [];
  let pictures = false;
  for (const [n, item] of spine.entries()) {
    progress(n / spine.length);
    if (item === nav) continue;
    const src = await read(item.path);
    if (!src) continue;
    let doc = new DOMParser().parseFromString(src, 'application/xhtml+xml');
    if (doc.getElementsByTagName('parsererror').length) doc = new DOMParser().parseFromString(src, 'text/html');
    const body = all(doc, 'body')[0];
    if (!body) continue;
    const type = [body, ...body.children].map((e) => e.getAttribute('epub:type') ?? '').join(' ');
    if (/\b(cover|titlepage|halftitlepage|copyright-page|toc|landmarks)\b/.test(type)) continue;
    let styles = '';
    for (const l of all(doc, 'link')) {
      if (!/stylesheet/i.test(l.getAttribute('rel') ?? '')) continue;
      const path = resolve(item.path, l.getAttribute('href') ?? '');
      if (!css.has(path)) css.set(path, (await read(path)) ?? '');
      styles += css.get(path) + '\n';
    }
    for (const s of all(doc, 'style')) styles += (s.textContent ?? '') + '\n';
    // Moved into an ordinary page first, so tags that close themselves don't swallow what follows.
    const page = document.implementation.createHTMLDocument('');
    const box = page.createElement('div');
    for (const c of [...body.childNodes]) box.append(page.importNode(c, true));
    if (box.querySelector('img,svg,image')) pictures = true;
    const style = page.createElement('style');
    style.textContent = styles;
    const m = await importClipboard({ html: style.outerHTML + box.innerHTML, text: '' });
    const blocks = toBlocks(m.paragraphs);
    if (!wordsIn(blocks)) continue;
    everything.push(...(everything.length ? [{ t: 'blank' }] : []), ...blocks);
    splitChapters(blocks).forEach((piece: any[], i: number) => {
      const got: Part = takeTitle(piece);
      if (!got.title && i === 0) {
        const label = names.get(item.path);
        // No title and not in the contents list: the rest of a chapter that was cut across files.
        if (!label && parts.length) { parts[parts.length - 1]!.blocks.push(...got.blocks); return; }
        got.title = label ?? '';
      }
      parts.push(got);
    });
  }
  if (!parts.length) throw new FileError('No text was found in this EPUB. It may be made of pictures of pages.');
  return { kind: 'epub', parts, blocks: everything, notes: pictures ? ['Pictures were left out.'] : [] };
}

// ---------- PDF ----------
interface Line { x: number; right: number; y: number; size: number; runs: [string, string][]; text: string }
const median = (a: number[]): number => { const s = [...a].sort((p, q) => p - q); return s[s.length >> 1] ?? 0; };
/** The value most of the numbers sit at, give or take a point or so. */
function usual(a: number[]): number {
  const n = new Map<number, number>();
  for (const v of a) n.set(Math.round(v / 2), (n.get(Math.round(v / 2)) ?? 0) + 1);
  const top = [...n].sort((p, q) => q[1] - p[1] || p[0] - q[0])[0];
  return top ? top[0] * 2 : 0;
}

async function openPdf(bytes: Uint8Array, progress: Progress): Promise<Opened> {
  const at = new URL('./pdf/', import.meta.url).href;
  let lib: any;
  try { lib = await import(/* @vite-ignore */ at + 'pdf.min.mjs'); } catch { throw new FileError('The PDF reader couldn’t load. Connect to the internet and try again.'); }
  lib.GlobalWorkerOptions.workerSrc = at + 'pdf.worker.min.mjs';
  const task = lib.getDocument({ data: bytes, isEvalSupported: false, useWasm: false, disableFontFace: true, useSystemFonts: false, verbosity: 0 });
  let pdf: any;
  try { pdf = await task.promise; } catch (e) {
    await task.destroy().catch(() => {});
    if ((e as Error).name === 'PasswordException') throw new FileError('This PDF is locked with a password. Save a copy without the password, then upload that.');
    throw new FileError('This PDF is damaged and can’t be opened. Try downloading it again.');
  }
  try {
    const allowed = await pdf.getPermissions();
    if (allowed && ![...allowed].includes(lib.PermissionFlag.COPY)) throw new FileError('This PDF is locked against copying its text, so it can’t be opened here. Use the original Word or EPUB file.');
    const pages: { lines: Line[]; h: number }[] = [];
    for (let n = 1; n <= pdf.numPages; n++) {
      const page = await pdf.getPage(n);
      const content = await page.getTextContent();
      await page.getOperatorList().catch(() => null); // brings in the real font names, which say what's italic
      const style = new Map<string, string>();
      const styleOf = (id: string): string => {
        if (!style.has(id)) {
          let f: any = null;
          try { f = page.commonObjs.has(id) ? page.commonObjs.get(id) : null; } catch { /* unknown font */ }
          const nm = f?.name ?? '';
          style.set(id, (f?.italic || /ital|obliq/i.test(nm) ? 'i' : '') + (f?.bold || f?.black || /bold|black|heavy/i.test(nm) ? 'b' : ''));
        }
        return style.get(id)!;
      };
      const rows: { y: number; size: number; bits: any[] }[] = [];
      for (const it of content.items) {
        if (typeof it.str !== 'string' || !it.str) continue;
        const [a, b, , , x, y] = it.transform;
        if (Math.abs(b) > Math.abs(a)) continue; // sideways text
        const size = Math.hypot(a, b) || it.height;
        let row = rows[rows.length - 1];
        if (!row || Math.abs(row.y - y) > Math.max(row.size, size) * 0.45) row = rows.find((r) => Math.abs(r.y - y) < size * 0.3);
        if (!row) rows.push((row = { y, size, bits: [] }));
        if (it.str.trim()) row.size = Math.max(row.size, size);
        row.bits.push({ x, w: it.width, s: it.str, f: styleOf(it.fontName), size });
      }
      const lines: Line[] = [];
      for (const r of rows.sort((p, q) => q.y - p.y)) {
        r.bits.sort((p, q) => p.x - q.x);
        const runs: [string, string][] = [];
        let edge: number | null = null;
        for (const bit of r.bits) {
          const last = runs[runs.length - 1];
          const space = edge !== null && bit.x - edge > bit.size * 0.16 && last && !/\s$/.test(last[0]) && !/^\s/.test(bit.s);
          const s = (space ? ' ' : '') + bit.s;
          if (last && (last[1] === bit.f || !s.trim())) last[0] += s; else runs.push([s, bit.f]);
          edge = bit.x + bit.w;
        }
        const solid = r.bits.filter((b: any) => b.s.trim());
        const text = runs.map((q) => q[0]).join('').trim();
        if (text) lines.push({ x: solid[0].x, right: Math.max(...solid.map((b: any) => b.x + b.w)), y: r.y, size: r.size, runs, text });
      }
      pages.push({ lines, h: page.view[3] - page.view[1] });
      page.cleanup();
      progress(n / pdf.numPages);
    }
    const blocks = reflow(pages);
    if (wordsIn(blocks) < 5) throw new FileError('No text was found in this PDF. It’s probably a scan, which is a picture of each page.');
    return { kind: 'pdf', blocks, parts: splitChapters(blocks).map(takeTitle), notes: ['PDFs don’t record where paragraphs begin, so this is worked out from the layout. Check it reads properly. A Word or EPUB file gives a better result.'] };
  } finally { await task.destroy().catch(() => {}); }
}

/** Rebuilds paragraphs from lines on a page. */
export function reflow(pages: { lines: Line[]; h: number }[]): any[] {
  // Running headers and footers: page numbers, or the same words page after page.
  const plain = (s: string) => s.replace(/\d+/g, '#').replace(/\s+/g, ' ').toLowerCase();
  const seen = new Map<string, number>();
  const edges = (p: { lines: Line[] }) => [...new Set([p.lines[0], p.lines[1], p.lines[p.lines.length - 1]].filter((l): l is Line => !!l))];
  for (const p of pages) for (const l of edges(p)) seen.set(plain(l.text), (seen.get(plain(l.text)) ?? 0) + 1);
  const everyLine = pages.flatMap((p) => p.lines);
  const size = median(everyLine.map((l) => l.size));
  const kept = pages.map((p) => {
    const drop = new Set<Line>();
    for (const l of edges(p)) {
      const first = l === p.lines[0], last = l === p.lines[p.lines.length - 1];
      const number = /^[-–—\s]*(page\s+)?(\d{1,4}|[ivxlc]{1,7})([-–—\s]*|\s+of\s+\d+)$/i.test(l.text) && (first || last);
      if (number || ((seen.get(plain(l.text)) ?? 0) >= Math.max(3, pages.length * 0.25) && l.text.length < 90 && /[a-z#]/i.test(plain(l.text)))) drop.add(l);
    }
    return p.lines.filter((l) => !drop.has(l));
  });
  const gaps: number[] = [];
  for (const ls of kept) for (let i = 1; i < ls.length; i++) { const g = ls[i - 1]!.y - ls[i]!.y; if (g > 0 && g < size * 4) gaps.push(g); }
  const gap = usual(gaps) || size * 1.3;

  // Words broken across lines are rejoined, unless the book spells them with a hyphen elsewhere.
  const hyphened = new Set((everyLine.map((l) => l.text).join(' ').toLowerCase().match(/[\p{L}’']+-[\p{L}’']+/gu)) ?? []);
  const marginOf = (ls: Line[]) => {
    const bodyLines = ls.filter((l) => Math.abs(l.size - size) < size * 0.12);
    return {
      left: bodyLines.length > 3 ? usual(bodyLines.map((l) => l.x)) : Math.min(...ls.map((l) => l.x)),
      right: Math.max(...(bodyLines.length ? bodyLines : ls).map((l) => l.right)),
    };
  };
  // The book's usual paragraph indent, so an indented short line isn't mistaken for a centred one.
  const insets = kept.flatMap((ls) => { if (!ls.length) return []; const { left } = marginOf(ls); return ls.map((l) => l.x - left).filter((x) => x > size * 0.6 && x < size * 5); });
  const usualIndent = insets.length > 5 ? usual(insets) : 0;
  const out: any[] = [];
  let cur: any = null, before: Line | null = null, beforeRight = 0;
  const close = () => { if (cur) { delete cur.y; out.push(cur); } cur = null; };
  for (const ls of kept) {
    if (!ls.length) continue;
    const { left, right } = marginOf(ls);
    ls.forEach((l, i) => {
      const top = i === 0;
      const space = top || !before ? 0 : before.y - l.y;
      const inset = l.x - left, short = right - l.right;
      const centred = !(usualIndent && Math.abs(inset - usualIndent) < 2.5) && inset > size * 1.2 && short > size * 1.2 && Math.abs(inset - short) < Math.max(size * 1.4, (right - left) * 0.05);
      const big = l.size > size * 1.14;
      const indent = !centred && inset > size * 0.6;
      const endedShort = before ? beforeRight - before.right > (beforeRight - left) * 0.12 : false;
      const ended = before ? /[.!?…:”’"'*)—–-]$/.test(before.text) : true;
      const kind = big ? 'big' : centred ? 'centre' : 'body';
      const fresh = !cur || cur.kind !== kind || kind === 'centre' || (kind === 'body' && indent) || space > gap * 1.45 || (endedShort && ended) || (top && cur.kind !== 'body');
      if (fresh && !(kind === 'big' && cur?.kind === 'big' && space < l.size * 1.9)) {
        close();
        if (!top && space > gap * 1.7 && out.length && !out[out.length - 1].h && kind === 'body') out.push({ t: 'blank' });
        cur = { t: 'p', r: [], kind };
        if (centred) cur.a = 'center';
        if (indent) cur.i = true;
        if (big) cur.h = l.size > size * 1.3 || /^(chapter|part|prologue|epilogue)\b/i.test(l.text) ? 1 : 2;
      }
      const runs = l.runs.map((r) => [r[0].replace(/\s+/g, ' '), r[1]] as [string, string]);
      if (runs.length) { runs[0]![0] = runs[0]![0].replace(/^ /, ''); runs[runs.length - 1]![0] = runs[runs.length - 1]![0].replace(/ $/, ''); }
      const tail = cur.r[cur.r.length - 1];
      if (tail) {
        const a = /([\p{L}’']+)[-\u00ad]$/u.exec(tail[0]), b = /^[\p{Ll}][\p{L}’']*/u.exec(l.text);
        if (a && b) { if (/\u00ad$/.test(tail[0]) || !hyphened.has(`${a[1]}-${b[0]}`.toLowerCase())) tail[0] = tail[0].slice(0, -1); }
        else if (!(/\S[—–]$/.test(tail[0]) && /^[\p{L}“‘]/u.test(l.text)) && !/^[—–]\S/.test(l.text)) tail[0] += ' '; // a close-set dash can start or end a line
      }
      for (const r of runs) { const e = cur.r[cur.r.length - 1]; if (e && e[1] === r[1]) e[0] += r[0]; else if (r[0]) cur.r.push([...r]); }
      before = l; beforeRight = right;
    });
  }
  close();
  for (const b of out) {
    delete b.kind;
    // A space after an italic word belongs to the plain text that follows.
    (b.r ?? []).forEach((r: [string, string], i: number) => {
      const next = b.r[i + 1];
      if (r[1] && next && /\s$/.test(r[0])) { r[0] = r[0].replace(/\s+$/, ''); if (!/^\s/.test(next[0])) next[0] = ` ${next[0]}`; }
    });
    if (b.r) b.r = b.r.filter((r: [string, string]) => r[0]);
  }
  return out;
}
