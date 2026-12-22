// PRINTING, in one place: the browser every sheet is printed with, and the stylesheets a link's sheets were designed on.
// Each link keeps its own copy of the styles (sheets/styles/), frozen on the day its sheets were last made, so a sheet
// printed again looks as it did; the app's own stylesheets can move on without touching one.
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
const need = createRequire(import.meta.url);

/** A headless Chromium. PLAYWRIGHT_CHROMIUM names the browser file; otherwise the cloud image's, then Playwright's own. */
export async function browser() {
  let pw; try { pw = need('playwright'); } catch { throw new Error('printing needs Playwright: it is on the cloud image, and `npm i -g playwright` puts it anywhere else (tools/README.md)'); }
  const at = [process.env.PLAYWRIGHT_CHROMIUM, '/opt/pw-browsers/chromium'].find(p => p && existsSync(p));
  return pw.chromium.launch(at ? { executablePath: at } : {});
}
/** The <link> tags for a sheet: `sheets` is the folder that holds styles/. links.css is the grid's, left out where a sheet draws none. */
export const styleLinks = (sheets, files = ['shared.css', 'links.css']) => files.map(f => `<link rel="stylesheet" href="${new URL(`styles/${f}`, sheets).href}">`).join('');
