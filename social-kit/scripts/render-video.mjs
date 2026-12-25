// Renders the branded intro (3s) and outro (4s) MP4s, vertical + landscape, with the synthesized stinger.
// Usage: python3 social-kit/scripts/make-stingers.py && node social-kit/scripts/render-video.mjs
import { chromium } from '/usr/local/lib/pnpm/5/.pnpm/playwright@1.63.0-alpha-2026-08-31/node_modules/playwright/index.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const kit = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const tpl = pathToFileURL(path.join(kit, 'video-templates/video-templates.html')).href;
const out = path.join(kit, 'exports');
fs.mkdirSync(out, { recursive: true });
const FPS = 30;
const jobs = [
  ['intro-vertical', 3, 1080, 1920, 'intro-stinger.wav'],
  ['intro-landscape', 3, 1920, 1080, 'intro-stinger.wav'],
  ['outro-vertical', 4, 1080, 1920, 'outro-stinger.wav'],
  ['outro-landscape', 4, 1920, 1080, 'outro-stinger.wav'],
];
const only = process.argv[2];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const [id, dur, w, h, wav] of jobs) {
  if (only && !id.includes(only)) continue;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'smesh-' + id));
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.goto(tpl + '?c=' + id + '&t=0');
  await page.waitForSelector('body[data-ready="1"]', { state: 'attached' });
  const total = Math.round(dur * FPS);
  for (let f = 0; f < total; f++) {
    await page.goto(tpl + '?c=' + id + '&t=' + (f / FPS).toFixed(4));
    await page.waitForSelector('body[data-ready="1"]', { state: 'attached' });
    await page.screenshot({ path: path.join(tmp, String(f).padStart(4, '0') + '.png'), clip: { x: 0, y: 0, width: w, height: h } });
  }
  await page.close();
  const mp4 = path.join(out, id + '.mp4');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, '%04d.png'),
    '-i', path.join(kit, 'video-templates/audio', wav),
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-pix_fmt', 'yuv420p', '-profile:v', 'high',
    '-c:a', 'aac', '-b:a', '112k', '-ar', '48000', '-shortest', '-movflags', '+faststart', mp4]);
  // keep a poster frame (final hold) for quick previews
  fs.copyFileSync(path.join(tmp, String(total - 1).padStart(4, '0') + '.png'), path.join(tmp, 'last.png'));
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(id, (fs.statSync(mp4).size / 1024).toFixed(0) + ' KB');
}
await browser.close();
