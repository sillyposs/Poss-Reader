// Themes, fonts and reading settings.
let home = '#543726', page = '#f1ecdd';
export const THEMES = {
  paper: { name: 'Paper', bg: '#f1ecdd', ink: '#35332a', mute: '#6a6553', acc: '#44634c' },
  sepia: { name: 'Sepia', bg: '#e6d5b4', ink: '#45341f', mute: '#6a5636', acc: '#70471f' },
  stone: { name: 'Stone', bg: '#d9dad6', ink: '#2f3331', mute: '#565b58', acc: '#36575e' },
  sage: { name: 'Sage', bg: '#d3ddcd', ink: '#28342a', mute: '#4f5f4a', acc: '#335a3b' },
  dusk: { name: 'Dusk', bg: '#25292b', ink: '#c3c4bc', mute: '#929894', acc: '#9dbda6' },
  ember: { name: 'Ember', bg: '#17110b', ink: '#c98f4e', mute: '#9c7446', acc: '#d9a05e' },
  black: { name: 'Black', bg: '#000000', ink: '#a9a69c', mute: '#7f7d75', acc: '#8fb59b' },
  custom: { name: 'My own' },
};
export const FONTS = {
  literata: ['Literata', '"Literata",Georgia,serif'],
  iowan: ['Iowan', '"Iowan Old Style","Palatino Linotype",Palatino,serif'],
  charter: ['Charter', 'Charter,"Bitstream Charter",Cambria,serif'],
  georgia: ['Georgia', 'Georgia,serif'],
  baskerville: ['Baskerville', 'Baskerville,"Libre Baskerville",Georgia,serif'],
  times: ['Times', '"Times New Roman",Times,serif'],
  avenir: ['Avenir', '"Avenir Next",Avenir,"Segoe UI",sans-serif'],
  atkinson: ['Atkinson', '"Atkinson",Verdana,sans-serif'],
};
export const DEFAULTS = {
  auto: true, day: 'paper', night: 'dusk', dim: 0, warm: 0, customBg: '#dfe4ea', customInk: '#2b3440',
  font: 'literata', size: 20, line: 1.6, margin: 28, spacing: 0,
  para: 'indent', justify: false, hyphens: false,
  mode: 'pages', turn: 'slide', footer: 'none', awake: true,
  book: false, drop: true, caps: true, breaks: 'flourish', shelf: 'match',
};
export const PRESETS = [
  { name: 'Daytime', s: { ...DEFAULTS, auto: false, day: 'paper' } },
  { name: 'Bedtime', s: { ...DEFAULTS, auto: false, day: 'ember', size: 22, line: 1.7, turn: 'fade', dim: 15 } },
];

/** Keeps only known settings with sensible values, for restored backups. */
export function tidySettings(s) {
  const out = { ...DEFAULTS };
  for (const k in DEFAULTS) if (s && typeof s[k] === typeof DEFAULTS[k]) out[k] = s[k];
  const num = (k, a, z) => { out[k] = Number.isFinite(out[k]) ? Math.min(z, Math.max(a, out[k])) : DEFAULTS[k]; };
  num('size', 14, 36); num('line', 1.2, 2.2); num('margin', 12, 72); num('spacing', 0, 8); num('dim', 0, 70); num('warm', 0, 100);
  if (!THEMES[out.day]) out.day = DEFAULTS.day;
  if (!THEMES[out.night]) out.night = DEFAULTS.night;
  if (!FONTS[out.font]) out.font = DEFAULTS.font;
  if (!['written', 'stars', 'flourish', 'space'].includes(out.breaks)) out.breaks = DEFAULTS.breaks;
  if (!['match', 'oak', 'walnut', 'painted'].includes(out.shelf)) out.shelf = DEFAULTS.shelf;
  for (const k of ['customBg', 'customInk']) if (!/^#[0-9a-f]{6}$/i.test(out[k])) out[k] = DEFAULTS[k];
  return out;
}

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (c) => '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const light = (c) => (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;
const dark = matchMedia('(prefers-color-scheme: dark)');

export const themeSlot = (s) => (s.auto && dark.matches ? 'night' : 'day');
export const onSystemChange = (fn) => dark.addEventListener('change', fn);
export function themeColours(s, id) {
  if (id !== 'custom') return THEMES[id];
  const bg = rgb(s.customBg), ink = rgb(s.customInk);
  return { bg: s.customBg, ink: s.customInk, mute: hex(mix(ink, bg, 0.25)), acc: s.customInk };
}

/** Dimming and warmth change the colours themselves, so they reach every part of the app. */
export function applyTheme(s) {
  const t = themeColours(s, s[themeSlot(s)]);
  const k = 1 - s.dim / 100, w = s.warm / 100;
  const shade = (h) => rgb(h).map((v, i) => v * k * (1 - w * [0, 0.16, 0.48][i]));
  const bg = shade(t.bg), ink = shade(t.ink), acc = shade(t.acc);
  const isDark = light(rgb(t.bg)) < 0.4;
  const set = (n, v) => document.documentElement.style.setProperty(n, v);
  set('--bg', hex(bg)); set('--ink', hex(ink)); set('--mute', hex(shade(t.mute))); set('--acc', hex(acc));
  set('--raise', hex(isDark ? mix(bg, ink, 0.09) : mix(bg, [255 * k, 255 * k * (1 - w * 0.16), 255 * k * (1 - w * 0.48)], 0.45)));
  set('--line', hex(mix(bg, ink, 0.2)));
  set('--cover', `brightness(${(isDark ? 0.82 : 1) * k}) sepia(${w * 0.35})`);
  set('--flag', hex(mix(bg, isDark ? acc : shade('#d9a036'), isDark ? 0.34 : 0.5)));
  // The bookcase. Dimming and warmth are laid over the wood pictures, as they are over covers.
  const wood = s.shelf === 'match' ? (isDark ? 'walnut' : 'oak') : s.shelf;
  const paint = wood === 'painted' ? mix(rgb(t.bg), isDark ? [150, 155, 158] : [255, 255, 255], 0.3) : [255, 255, 255];
  const tone = { walnut: [84, 55, 38], oak: [190, 143, 92], painted: paint.map((v) => v * 0.8) }[wood];
  const paleWood = light(tone) > 0.4;
  document.documentElement.dataset.wood = wood;
  set('--paint', hex(paint));
  set('--home', home = hex(shade(hex(tone))));
  set('--woodf', `brightness(${(isDark && wood !== 'painted' ? 0.86 : 1) * k}) sepia(${w * 0.35})`);
  set('--woodink', hex(shade(paleWood ? '#2a1a0c' : '#ecdcc2')));
  set('--engrave', paleWood ? '0 1px 0 rgb(255 255 255/.35)' : '0 -1px 0 rgb(0 0 0/.6),0 1px 2px rgb(0 0 0/.5)');
  // Labels are cut into the shelf in the wood's own colour. Only the progress bar stands out.
  set('--plate', paleWood ? 'rgb(70 40 12/.13)' : 'rgb(10 5 2/.34)');
  set('--plateline', paleWood ? 'rgb(70 40 12/.26)' : 'rgb(222 184 128/.17)');
  set('--plateink', hex(shade(paleWood ? '#35210f' : '#d8c4a2')));
  set('--track', paleWood ? 'rgb(60 32 8/.24)' : 'rgb(0 0 0/.55)');
  set('--fill', hex(shade(paleWood ? '#6b3d14' : '#d9a95c')));
  document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  page = hex(bg);
  tintEdges();
}
/** The strips behind the clock and at the foot of the screen take the colour of whatever is showing. */
export function tintEdges(onShelf = document.body.classList.contains('home')) {
  document.documentElement.classList.toggle('home', onShelf);
  document.querySelector('meta[name=theme-color]').content = onShelf ? home : page;
}
