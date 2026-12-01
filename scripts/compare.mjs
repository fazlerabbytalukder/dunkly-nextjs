// npm run dev  (in another terminal), then: node scripts/compare.mjs
import { chromium } from 'playwright';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import fs from 'node:fs';

const ORIGIN = 'https://dunkly.webflow.io';
const LOCAL = 'http://localhost:3000';
const pages = ['/build-a-box', '/product/the-six', '/product/the-dozen', '/product/the-party'];
const widths = [1440, 1280, 991, 767, 479, 375];

const crop = (img, w, h) => {
  const out = new PNG({ width: w, height: h });
  PNG.bitblt(img, out, 0, 0, w, h, 0, 0);
  return out;
};

fs.mkdirSync('qa', { recursive: true });
const browser = await chromium.launch();

for (const p of pages) {
  for (const w of widths) {
    const shots = [];
    for (const base of [ORIGIN, LOCAL]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.goto(base + p, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(800);
      shots.push(PNG.sync.read(await page.screenshot({ fullPage: true })));
      await ctx.close();
    }
    const [a, b] = shots;
    const W = Math.min(a.width, b.width);
    const H = Math.min(a.height, b.height);
    const A = crop(a, W, H);
    const B = crop(b, W, H);
    const diff = new PNG({ width: W, height: H });
    const bad = pixelmatch(A.data, B.data, diff.data, W, H, { threshold: 0.1 });
    const name = `${p.replaceAll('/', '_')}_${w}`;
    fs.writeFileSync(`qa/${name}_diff.png`, PNG.sync.write(diff));
    console.log(
      `${name}: ${((bad / (W * H)) * 100).toFixed(2)}% different, height original ${a.height}px vs clone ${b.height}px`,
    );
  }
}
await browser.close();
