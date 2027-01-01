// Turns pasted text into the app's own simple format, and spots chapter titles.
// Nothing here touches the screen or storage.
//
// A chapter is a list of blocks:
//   { t:'p', r:[['words','i'], ...], a:'center'|'right', i:true, l:24, h:2 }
//   { t:'blank' }  an empty line      { t:'rule' }  a horizontal line
// Formatting letters: i italic, b bold, u underline, s strikethrough,
// ^ raised, _ lowered.

const BREAK = /^[\s*#•·~_=⁂❦◆\-–—.]{1,15}$/;
const HEAD = /^(chapter|part|prologue|epilogue|interlude|foreword|preface|afterword|acknowledge?ments)\b/i;

export const textOf = (b) => (b.r || []).map((r) => r[0]).join('');
export const isBreak = (b) => b.t === 'rule' || (b.t === 'p' && !b.h && BREAK.test(textOf(b)) && !/^[.…\s]+$/.test(textOf(b)));
export const wordsIn = (blocks) => blocks.reduce((n, b) => n + (textOf(b).match(/[\p{L}\p{N}][\p{L}\p{N}’'\-]*/gu) || []).length, 0);

function flags(run) {
  return (run.italic ? 'i' : '') + (run.bold ? 'b' : '') + (run.underline && !run.link ? 'u' : '') +
    (run.strike ? 's' : '') + (run.position === 'super' ? '^' : run.position === 'sub' ? '_' : '');
}

/** From the paste engine's paragraphs to blocks. */
export function toBlocks(paragraphs) {
  const out = [];
  for (const p of paragraphs) {
    if (p.kind === 'rule') { out.push({ t: 'rule' }); continue; }
    const runs = [];
    for (const r of p.runs) {
      const f = flags(r);
      const last = runs[runs.length - 1];
      if (last && last[1] === f) last[0] += r.text;
      else runs.push([r.text, f]);
    }
    // Tabs or spaces typed at the start of a paragraph are an indent.
    let typedIndent = false;
    while (runs.length) {
      const lead = /^[\s\u00a0]+/.exec(runs[0][0]);
      if (!lead) break;
      if (/\t|[ \u00a0]{2,}/.test(lead[0])) typedIndent = true;
      runs[0][0] = runs[0][0].slice(lead[0].length);
      if (runs[0][0]) break;
      runs.shift();
    }
    if (!runs.some((r) => r[0].trim())) { out.push({ t: 'blank' }); continue; }
    const b = { t: 'p', r: runs };
    if (p.align === 'center' || p.align === 'right') b.a = p.align;
    if (p.indentFirstPt > 2 || typedIndent) b.i = true;
    if (p.indentLeftPt > 6) b.l = Math.min(72, Math.round(p.indentLeftPt));
    if (p.kind === 'heading') b.h = p.headingLevel || 1;
    out.push(b);
  }
  return trim(out);
}

function trim(blocks) {
  let a = 0, z = blocks.length;
  while (a < z && blocks[a].t === 'blank') a++;
  while (z > a && blocks[z - 1].t === 'blank') z--;
  return blocks.slice(a, z);
}

const allBold = (b) => b.r.every((r) => r[1].includes('b') || !r[0].trim());

/** A line that announces a chapter on its own, such as "Chapter Three". */
function isChapterLine(b) {
  if (b.t !== 'p') return false;
  const s = textOf(b).trim();
  if (!s || s.length > 90) return false;
  if (b.h && b.h <= 2) return true;
  if (!HEAD.test(s) || /[.,;”"]$/.test(s)) return false;
  // "Part of him wanted to go" is a sentence, not a heading.
  return /^(chapter|part)\s+([\divxlc]+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|(thir|four|fif|six|seven|eigh|nine)teen|(twen|thir|for|fif|six|seven|eigh|nine)ty([\s-]\w+)?)\s*($|[:.\-–—])/i.test(s)
    || (!/^(chapter|part)/i.test(s) && (s.split(/\s+/).length <= 1 || /^\w+\s*[:\-–—]/.test(s)));
}

/** A short line set apart like a title: a heading, or centred or bold. */
function looksLikeTitle(b) {
  if (!b || b.t !== 'p' || isBreak(b)) return false;
  const s = textOf(b).trim();
  if (!s || s.length > 80) return false;
  if (b.h) return true;
  return (b.a === 'center' || allBold(b)) && !/[,;:”"]$/.test(s);
}

const clean = (b) => textOf(b).replace(/\s+/g, ' ').trim();

/** Takes the title, and a second title line if there is one, off the top. */
export function takeTitle(blocks) {
  const first = blocks[0];
  if (!first || !(isChapterLine(first) || looksLikeTitle(first))) return { title: '', subtitle: '', blocks };
  let next = 1;
  while (blocks[next]?.t === 'blank') next++;
  if (looksLikeTitle(blocks[next]) || (blocks[next] && isChapterLine(blocks[next]))) {
    return { title: clean(first), subtitle: clean(blocks[next]), blocks: trim(blocks.slice(next + 1)) };
  }
  return { title: clean(first), subtitle: '', blocks: trim(blocks.slice(1)) };
}

/** Splits a paste holding several chapters. Returns one entry if it's just one. */
export function splitChapters(blocks) {
  const starts = [];
  let lastHead = -9;
  blocks.forEach((b, i) => {
    if (b.t === 'blank') { if (lastHead === i - 1) lastHead = i; return; }
    if (!isChapterLine(b)) return;
    if (lastHead !== i - 1) starts.push(i); // a heading straight after a heading is its second line
    lastHead = i;
  });
  if (starts.length < 2) return [blocks];
  if (starts[0] > 0) starts.unshift(0);
  return starts.map((s, n) => trim(blocks.slice(s, starts[n + 1]))).filter((c) => c.length);
}

/**
 * True when the document leaves an empty line between ordinary paragraphs, so
 * an empty line there is spacing and not a scene break.
 */
export function blanksAreSpacing(blocks) {
  let gaps = 0, joins = 0;
  for (let i = 1; i < blocks.length; i++) {
    if (blocks[i].t !== 'p') continue;
    if (blocks[i - 1].t === 'p') joins++;
    else if (blocks[i - 1].t === 'blank') gaps++;
  }
  return gaps > joins * 0.5;
}

/** The words either side of a marked word, so the list makes sense on its own. */
export function around(text, o, len) {
  const pre = text.slice(Math.max(0, o - 70), o), post = text.slice(o + len, o + len + 70);
  return { pre: o > 70 ? pre.replace(/^\S*\s/, '') : pre, post: o + len + 70 < text.length ? post.replace(/\s\S*$/, '') : post };
}

/**
 * After a chapter's text is replaced, finds where each marked word is now.
 * Marks whose surroundings changed are kept, but flagged as lost.
 */
export function moveFlags(flags, blocks) {
  const texts = blocks.map(textOf);
  return flags.map((f) => {
    const before = f.pre.slice(-30), look = before + f.word + f.post.slice(0, 30);
    let best = null;
    texts.forEach((t, p) => {
      for (let i = t.indexOf(look); i >= 0; i = t.indexOf(look, i + 1)) {
        if (!best || Math.abs(p - f.p) < Math.abs(best.p - f.p)) best = { p, o: i + before.length };
      }
    });
    return best ? { ...f, ...best, lost: false } : { ...f, lost: true };
  });
}
