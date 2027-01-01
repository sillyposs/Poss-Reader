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
const standalone = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
/** How to install from here, or 'none' if it's already installed or can't be. */
export const howToInstall = () => (standalone || done ? 'none' : installKind(navigator.userAgent, navigator.maxTouchPoints || 0, !!offer));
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
