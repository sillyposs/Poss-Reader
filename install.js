// Works out how this device installs web apps. Shared with Curly Quotes.
export function installKind(ua, touchPoints, canPrompt) {
  // iPads describe themselves as Macs, but Macs have no touchscreen.
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && touchPoints > 1)) return 'ios';
  if (canPrompt) return 'prompt';
  if (/Android/.test(ua)) return 'android-menu';
  const safari = /Safari\//.test(ua) && !/Chrome\/|Chromium\/|Edg\/|OPR\//.test(ua);
  if (/Macintosh/.test(ua) && safari && Number(/Version\/(\d+)/.exec(ua)?.[1] ?? 0) >= 17) return 'mac-safari';
  return 'none'; // Firefox on a computer, for one, can't install web apps
}

let offer = null, done = false;
/**
 * Whether this is the installed app. A link tapped inside another installed app,
 * such as Curly Quotes, opens in a small browser window that claims to be one
 * too, so that claim is checked: the window was sent here by another site, and
 * on iPhones its toolbars take up far more room than the clock does.
 */
export function isApp() {
  if (navigator.standalone !== true && !matchMedia('(display-mode: standalone)').matches) return false;
  if (navigator.standalone !== true) return true;
  try { if (document.referrer && new URL(document.referrer).origin !== location.origin) return false; } catch { /* no usable address */ }
  const tall = Math.max(screen.width, screen.height);
  const upright = innerHeight > innerWidth;
  return !(/iPhone|iPod/.test(navigator.userAgent) && upright && tall - innerHeight > 110);
}
/** How to install from here, or 'none' if it's already installed or can't be. */
export const howToInstall = () => (isApp() || done ? 'none' : installKind(navigator.userAgent, navigator.maxTouchPoints || 0, !!offer));
export function watchInstall(changed) {
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); offer = e; changed(); });
  addEventListener('appinstalled', () => { done = true; offer = null; changed(); });
}
/** Opens the browser's own install window. Chrome and Edge only. */
export async function install() {
  const e = offer;
  offer = null; // each offer can be used once
  if (!e) return false;
  await e.prompt();
  done = (await e.userChoice).outcome === 'accepted';
  return done;
}
