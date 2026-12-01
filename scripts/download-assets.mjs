// Run once: node scripts/download-assets.mjs   (Node 18+)
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const CDN = 'https://cdn.prod.website-files.com/6af9df905fb640fcfdcf8cba/';
const FONTS = 'https://webflow-files-prod.global.ssl.fastly.net/6af9df905fb640fcfdcf8cba/fonts/';

const assets = [
  // donuts
  [CDN + '6af9e0f3d73ae5b7c4dcf81d_donut-classic-double-dark.webp', 'public/images/donuts/classic-double-dark.webp'],
  [CDN + '6af9e10bfc8459c2b7823c47_donut-hazelnut-crunch.webp', 'public/images/donuts/hazelnut-crunch.webp'],
  [CDN + '6af9e10cfc8459c2b7823cb3_donut-strawberry-dip.webp', 'public/images/donuts/strawberry-dip.webp'],
  [CDN + '6af9e10c0ebf9bb7ddd9c945_donut-sprinkle-party.webp', 'public/images/donuts/sprinkle-party.webp'],
  [CDN + '6af9e10cfc8459c2b7823c7b_donut-salted-caramel.webp', 'public/images/donuts/salted-caramel.webp'],
  [CDN + '6af9e10c99c6d173a0872b29_donut-triple-cocoa.webp', 'public/images/donuts/triple-cocoa.webp'],
  [CDN + '6af9e10ad73ae5b7c4dcffab_donut-cookies-and-cream.webp', 'public/images/donuts/cookies-and-cream.webp'],
  [CDN + '6af9e10ad73ae5b7c4dcffe7_donut-dark-orange.webp', 'public/images/donuts/dark-orange.webp'],
  // social + icons
  [CDN + '6afa0aafeee721d755edec4b_dunkly-og.jpg', 'public/og/dunkly-og.jpg'],
  [CDN + '6afa13fa17056e56fe480dbe_dunkly-icon-512.png', 'src/app/icon.png'],
  [CDN + '6afa13fa17056e56fe480dbe_dunkly-icon-512.png', 'src/app/apple-icon.png'],
  // fonts
  [FONTS + '6af9e1584e5593646c11a9f5-BagelFatOne-Regular.woff2', 'src/fonts/BagelFatOne-Regular.woff2'],
  [FONTS + '6af9e1584689f4bf779d63c6-Outfit-400.woff2', 'src/fonts/Outfit-400.woff2'],
  [FONTS + '6af9e1584689f4bf779d63da-Outfit-500.woff2', 'src/fonts/Outfit-500.woff2'],
  [FONTS + '6af9e15802f5f728bcb68d20-Outfit-600.woff2', 'src/fonts/Outfit-600.woff2'],
  [FONTS + '6af9e15807e94c8f8e2b96b3-Outfit-700.woff2', 'src/fonts/Outfit-700.woff2'],
  [FONTS + '6af9e15907e94c8f8e2b96cd-Outfit-800.woff2', 'src/fonts/Outfit-800.woff2'],
];

for (const [url, out] of assets) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, Buffer.from(await res.arrayBuffer()));
  console.log('✓', out);
}
