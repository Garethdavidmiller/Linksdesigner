// PRINTING, in one place: the browser every page is printed with, the stylesheets it stands on, and the fitting to its paper.
// Every page is Satin 1.1 (owner, 22 Dec 2026). A link keeps its own copy of the styles (sheets/styles/), so the app's can move on
// without touching one. A sheet already sent is its stored PDF, and is never printed again.
import { copyFileSync, existsSync } from 'node:fs';
import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const need = createRequire(import.meta.url);

/** A headless Chromium. PLAYWRIGHT_CHROMIUM names the browser file; otherwise the cloud image's, then Playwright's own. */
export async function browser() {
  let pw; try { pw = need('playwright'); } catch { throw new Error('printing needs Playwright: it is on the cloud image, and `npm i -g playwright` puts it anywhere else (tools/README.md)'); }
  const at = [process.env.PLAYWRIGHT_CHROMIUM, '/opt/pw-browsers/chromium'].find(p => p && existsSync(p));
  return pw.chromium.launch(at ? { executablePath: at } : {});
}
/** The <link> tags for a page: `sheets` is the folder that holds styles/. satin.css is every page's ground, and comes first. */
export const styleLinks = (sheets, files) => files.map(f => `<link rel="stylesheet" href="${new URL(`styles/${f}`, sheets).href}">`).join('');

/** EVERY PAGE FITS ITS PAPER. Each `.page` is given one scale, --k, the largest from `most` down to `least` at which everything on it ends clear
 *  of its footer, nothing is wider than the page, and no cell or tile cuts its own words off. A page that does not fit at the least is
 *  refused by name, so a sheet never prints a line under its footer, a page over two sheets, or type too small to read. */
export async function fitPages(pg, what, { most = 1.2, least = .8, clear = 8, width = 711 } = {}) {
  await pg.emulateMedia({ media: 'print' }); await pg.setViewportSize({ width, height: 1100 }); await pg.evaluate(() => document.fonts.ready);
  const fitted = await pg.evaluate(([most, least, clear]) => [...document.querySelectorAll('.page')].map(p => {
    const foot = p.querySelector(':scope > .foot'), kids = [...p.children].filter(c => c !== foot);
    const cut = e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline';
    const over = k => { p.style.setProperty('--k', k); const low = Math.max(...kids.map(c => c.getBoundingClientRect().bottom)) + clear - foot.getBoundingClientRect().top; if (low > 0) return `${Math.round(low)}px too long`;
      if (p.scrollWidth > p.clientWidth) return `${p.scrollWidth - p.clientWidth}px too wide`; const c = [...p.querySelectorAll('td, th, .shift-cell-btn, .tile, .fig b, .card, .card h3, .foot > span')].find(cut); return c ? `“${c.textContent.trim().slice(0, 40)}” is cut off` : ''; };
    let k = most, why; while ((why = over(k)) && k > least) k = Math.round((k - .01) * 100) / 100; return { k, why }; }), [most, least, clear]);
  const bad = fitted.map((f, i) => f.why && `page ${i + 1}, ${f.why}`).filter(Boolean); if (bad.length) throw new Error(`${what}: this does not fit its paper at the smallest type that can be read: ${bad.join('; ')}`);
  return fitted.map(f => f.k);
}

/** A SHEET ALREADY SENT IS NEVER PRINTED OVER. The stored PDF is the paper somebody was handed, in the words and the look of its day; a new print of the
 *  same thing stays in sheets/out/. Only `--again` replaces it, for a rule or a figure the owner has said was wrong. Returns whether it was stored. */
export function keepSent(from, to, again = process.argv.includes('--again')) {
  if (process.argv.includes('--no-ship')) return false; const at = to instanceof URL ? fileURLToPath(to) : to; if (existsSync(at) && !again) { console.log(`  kept as it was sent: ${basename(at)}. The new print is ${from}`); return false; }
  copyFileSync(from, at); console.log(`  stored: ${basename(at)}`); return true;
}
