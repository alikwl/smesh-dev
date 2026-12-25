// Renders every social-kit HTML template to PNG in social-kit/exports/.
// Usage: node social-kit/scripts/render-templates.mjs
import { chromium } from '/usr/local/lib/pnpm/5/.pnpm/playwright@1.63.0-alpha-2026-08-31/node_modules/playwright/index.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const kit = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const out = path.join(kit, 'exports');
fs.mkdirSync(out, { recursive: true });
const jobs = [
  ['templates/post-single.html', null],
  ['templates/reel-cover.html', null],
  ['templates/carousel-kit.html', null],
];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 2000 }, deviceScaleFactor: 1 });
for (const [file] of jobs) {
  await page.goto(pathToFileURL(path.join(kit, file)).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const slides = await page.$$('.slide[data-export]');
  for (const s of slides) {
    const name = await s.getAttribute('data-export');
    const p = path.join(out, name + '.png');
    await s.screenshot({ path: p });
    execFileSync('python3', ['-c', `from PIL import Image; im=Image.open(${JSON.stringify(p)}).convert('RGB'); im.save(${JSON.stringify(p)}, optimize=True); print(${JSON.stringify(name)}, im.size)`], { stdio: 'inherit' });
  }
}
await browser.close();
