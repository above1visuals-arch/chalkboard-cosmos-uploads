// dump the burned-in caption cues → cues.json (for the .srt)
import fs from 'fs'; import path from 'path';
const LIB = process.env.LIB; const { openDemo, closeServer } = await import(path.join(LIB, 'core/render/page.mjs'));
const dir = path.dirname(new URL(import.meta.url).pathname);
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920 });
const c = await page.evaluate(() => window.CUES);
fs.writeFileSync(path.join(dir, 'cues.json'), JSON.stringify(c, null, 1)); console.log('cues', c.length);
await browser.close(); closeServer();
