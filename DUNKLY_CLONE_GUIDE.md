# Dunkly "Build a Box" — Pixel‑Perfect Clone Guide

**Next.js (App Router) · TypeScript · Tailwind CSS v4 · GSAP (ScrollTrigger + SplitText) · Lenis**

Source analysed: `https://dunkly.webflow.io/build-a-box` + its inner pages `/product/the-six`, `/product/the-dozen`, `/product/the-party`, plus the shared navbar, mobile menu, cart drawer and footer.

Every value in this file (colors, sizes, breakpoints, easings, durations, stagger, scroll‑trigger positions) was extracted from the live site's compiled Webflow CSS, its DOM, and its Webflow IX3 (GSAP) interaction config — not eyeballed. Follow the sections in order and the result will match the original at every breakpoint.

> **Scope decisions:** Cart is **UI only** (drawer opens/closes and looks identical, shows the empty state; no real cart logic or checkout). Links to pages outside scope (`/shop`, `/our-story`, …) are kept as‑is and will 404 unless you add placeholders (on desktop, Next's link prefetching will also log those 404s in the console — add simple placeholder pages or `prefetch={false}` to silence them).
>
> **Licensing note:** Dunkly is a Webflow template/demo brand. Its photos, copy and brand belong to their creator. Outfit and Bagel Fat One are SIL OFL fonts (free). Use this clone for learning or portfolio work, and get the template licence or permission before you ship it commercially.

---

## Table of contents

1. [What the original is built with](#1-what-the-original-is-built-with)
2. [Tech stack & versions](#2-tech-stack--versions)
3. [Project setup](#3-project-setup)
4. [Folder structure](#4-folder-structure)
5. [Asset export (images, icons, fonts, SVGs)](#5-asset-export)
6. [Design tokens & `globals.css`](#6-design-tokens--globalscss)
7. [Fonts](#7-fonts)
8. [Content data](#8-content-data)
9. [GSAP setup, providers & root layout](#9-gsap-setup-providers--root-layout)
10. [Shared components (Nav, Menu, Cart, Footer…)](#10-shared-components)
11. [Page: `/build-a-box`](#11-page-build-a-box)
12. [Page: `/product/[slug]`](#12-page-productslug)
13. [Animation system (scroll, load, hover, loops)](#13-animation-system)
14. [Responsive matrix](#14-responsive-matrix)
15. [Quirks of the original to keep](#15-quirks-of-the-original-to-keep)
16. [Pixel‑perfect QA](#16-pixel-perfect-qa)
17. [Build order & acceptance checklist](#17-build-order--acceptance-checklist)

---

## 1. What the original is built with

| Layer | Original | Clone equivalent |
|---|---|---|
| Platform | Webflow (+ Webflow Ecommerce for cart/products) | Next.js App Router, static pages |
| Styling | Webflow class CSS (`dunkly.webflow.shared.css`), desktop‑first | Tailwind v4 with custom tokens, `max-*` variants |
| Animations | **Webflow IX3** = GSAP **3.15.0** + **SplitText** + **ScrollTrigger** | `gsap` + `@gsap/react` (same plugins, same values) |
| Smooth scroll | **Lenis 1.3.27** (`lerp 0.1`, `wheelMultiplier 0.9`, desktop mouse/trackpad only) | `lenis` package, same options |
| Fonts | Bagel Fat One 400 (display) + Outfit 400/500/600/700/800 (body), self‑hosted woff2 | `next/font/local` with the same woff2 files |
| Breakpoints | `≤991px`, `≤767px`, `≤479px` (desktop‑first) | `max-lg` (<992), `max-md` (<768), `max-sm` (<480) |

**Important behaviour discovered in the IX3 config:** all *scroll* reveal animations and card *hover* lifts run **only on desktop (≥992px)** and never with `prefers-reduced-motion`. On tablet/mobile the content is static. Load animations (nav drop‑in, product intro), looping animations (sticker wobble, product float) and the mobile‑menu toggle run on all sizes.

---

## 2. Tech stack & versions

| Package | Version | Why |
|---|---|---|
| `next` | latest (15+/16) | App Router, `next/font`, `next/image` |
| `react`, `react-dom` | 19 | |
| `typescript` | 5.x | |
| `tailwindcss` | **v4** (wired up by `create-next-app` — PostCSS plugin, or the `@tailwindcss/turbopack` loader on Next 16) | CSS‑first `@theme` tokens |
| `gsap` | **^3.13** (original runs 3.15.0) | SplitText & ScrollTrigger ship free in the public package since 3.13 |
| `@gsap/react` | latest | `useGSAP` hook (auto cleanup) |
| `lenis` | **^1.3.27** | smooth scroll identical to original |
| `clsx` | latest | class merging |

**Verified build:** every code block in this guide was extracted into a fresh project and built with **Next.js 16.4.6** (default `cacheComponents: true`), **Tailwind 4.3.3**, **GSAP 3.15.1**, **Lenis 1.3.29**: TypeScript passes, `next build` prerenders all 4 pages statically, and a headless run confirmed the load, scroll, hover, menu and cart animations fire with the values in §13.

---

## 3. Project setup

```bash
npx create-next-app@latest dunkly-clone --ts --tailwind --eslint --app --src-dir --import-alias "@/*"
cd dunkly-clone
npm i gsap @gsap/react lenis clsx
# optional, for the QA script in §16
npm i -D playwright pixelmatch pngjs
```

Delete the starter content from `src/app/page.tsx` and `src/app/globals.css` (you will replace both).

---

## 4. Folder structure

```
dunkly-clone/
├─ scripts/
│  ├─ download-assets.mjs        # §5 – pulls every image/font/icon from the original
│  └─ compare.mjs                # §16 – screenshot diff vs original
├─ public/
│  ├─ images/donuts/*.webp       # 8 transparent donut cut-outs (800×800 WebP)
│  └─ og/dunkly-og.jpg
└─ src/
   ├─ app/
   │  ├─ layout.tsx
   │  ├─ globals.css
   │  ├─ icon.png                # favicon (from dunkly-icon-512.png)
   │  ├─ apple-icon.png
   │  ├─ page.tsx                # redirect → /build-a-box
   │  ├─ build-a-box/page.tsx
   │  └─ product/[slug]/page.tsx
   ├─ fonts/                     # 6 woff2 files
   ├─ lib/
   │  ├─ gsap.ts
   │  ├─ fonts.ts
   │  ├─ cn.ts
   │  └─ data.ts
   └─ components/
      ├─ providers/SmoothScroll.tsx
      ├─ providers/UIProvider.tsx
      ├─ animation/SiteAnimations.tsx
      ├─ ui/Icons.tsx
      ├─ ui/PillLabel.tsx
      ├─ ui/ScallopEdge.tsx
      ├─ layout/Nav.tsx
      ├─ layout/MobileMenu.tsx
      ├─ layout/CartButton.tsx
      ├─ layout/CartDrawer.tsx
      ├─ layout/Footer.tsx
      ├─ build-a-box/BuildHero.tsx
      ├─ build-a-box/BoxCard.tsx
      ├─ build-a-box/PickASize.tsx
      ├─ build-a-box/LineUp.tsx
      └─ product/ProductDetail.tsx
```

`src/lib/cn.ts`:

```ts
import clsx, { type ClassValue } from 'clsx';
export const cn = (...v: ClassValue[]) => clsx(v);
```

---

## 5. Asset export

### 5.1 Manifest (every image, icon and font used by the 4 pages)

| Local path | Original URL | Used in |
|---|---|---|
| `public/images/donuts/classic-double-dark.webp` | `https://cdn.prod.website-files.com/6af9df905fb640fcfdcf8cba/6af9e0f3d73ae5b7c4dcf81d_donut-classic-double-dark.webp` | lineup, "the six" front, PDP the‑six |
| `public/images/donuts/hazelnut-crunch.webp` | `…/6af9df905fb640fcfdcf8cba/6af9e10bfc8459c2b7823c47_donut-hazelnut-crunch.webp` | lineup, "the dozen" front, PDP the‑dozen |
| `public/images/donuts/strawberry-dip.webp` | `…/6af9df905fb640fcfdcf8cba/6af9e10cfc8459c2b7823cb3_donut-strawberry-dip.webp` | lineup, footer donut 1 |
| `public/images/donuts/sprinkle-party.webp` | `…/6af9df905fb640fcfdcf8cba/6af9e10c0ebf9bb7ddd9c945_donut-sprinkle-party.webp` | lineup, "the six" back, footer donut 3 |
| `public/images/donuts/salted-caramel.webp` | `…/6af9df905fb640fcfdcf8cba/6af9e10cfc8459c2b7823c7b_donut-salted-caramel.webp` | lineup, "the dozen" back, footer donut 2 |
| `public/images/donuts/triple-cocoa.webp` | `…/6af9df905fb640fcfdcf8cba/6af9e10c99c6d173a0872b29_donut-triple-cocoa.webp` | lineup, "the party" front, PDP the‑party |
| `public/images/donuts/cookies-and-cream.webp` | `…/6af9df905fb640fcfdcf8cba/6af9e10ad73ae5b7c4dcffab_donut-cookies-and-cream.webp` | lineup, "the party" back |
| `public/images/donuts/dark-orange.webp` | `…/6af9df905fb640fcfdcf8cba/6af9e10ad73ae5b7c4dcffe7_donut-dark-orange.webp` | lineup |
| `public/og/dunkly-og.jpg` | `…/6af9df905fb640fcfdcf8cba/6afa0aafeee721d755edec4b_dunkly-og.jpg` | Open Graph / Twitter image |
| `src/app/icon.png` + `src/app/apple-icon.png` | `…/6af9df905fb640fcfdcf8cba/6afa13fa17056e56fe480dbe_dunkly-icon-512.png` | favicon + apple touch icon |
| `src/fonts/BagelFatOne-Regular.woff2` | `https://webflow-files-prod.global.ssl.fastly.net/6af9df905fb640fcfdcf8cba/fonts/6af9e1584e5593646c11a9f5-BagelFatOne-Regular.woff2` | display font |
| `src/fonts/Outfit-400.woff2` | `…/fonts/6af9e1584689f4bf779d63c6-Outfit-400.woff2` | body |
| `src/fonts/Outfit-500.woff2` | `…/fonts/6af9e1584689f4bf779d63da-Outfit-500.woff2` | body |
| `src/fonts/Outfit-600.woff2` | `…/fonts/6af9e15802f5f728bcb68d20-Outfit-600.woff2` | body |
| `src/fonts/Outfit-700.woff2` | `…/fonts/6af9e15807e94c8f8e2b96b3-Outfit-700.woff2` | body |
| `src/fonts/Outfit-800.woff2` | `…/fonts/6af9e15907e94c8f8e2b96cd-Outfit-800.woff2` | body |

Notes

- All donut images are **800×800 transparent WebP**. Webflow also serves `-p-500.webp` / `-p-800.webp` variants; you don't need them because `next/image` generates its own sizes.
- The 3 product pages use CMS copies of the same donuts (`cdn.prod.website-files.com/6af9e2631e8a2fdb6c0a12a6/6af9ea696c458b669cf394ce_…classic-double-dark.webp`, `…394e2_…hazelnut-crunch.webp`, `…394d9_…triple-cocoa.webp`). They're byte‑identical in purpose, so the clone reuses the local donut files.
- The cart icon, close icon and scallop edge are **inline SVGs** (code in §5.3) — no files needed.

### 5.2 Download script — `scripts/download-assets.mjs`

```js
// Run once: node scripts/download-assets.mjs   (Node 18+)
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const CDN = 'https://cdn.prod.website-files.com/6af9df905fb640fcfdcf8cba/';
const FONTS = 'https://webflow-files-prod.global.ssl.fastly.net/6af9df905fb640fcfdcf8cba/fonts/';

const assets = [
  // donuts
  [CDN + '6af9e0f3d73ae5b7c4dcf81d_donut-classic-double-dark.webp', 'public/images/donuts/classic-double-dark.webp'],
  [CDN + '6af9e10bfc8459c2b7823c47_donut-hazelnut-crunch.webp',     'public/images/donuts/hazelnut-crunch.webp'],
  [CDN + '6af9e10cfc8459c2b7823cb3_donut-strawberry-dip.webp',      'public/images/donuts/strawberry-dip.webp'],
  [CDN + '6af9e10c0ebf9bb7ddd9c945_donut-sprinkle-party.webp',      'public/images/donuts/sprinkle-party.webp'],
  [CDN + '6af9e10cfc8459c2b7823c7b_donut-salted-caramel.webp',      'public/images/donuts/salted-caramel.webp'],
  [CDN + '6af9e10c99c6d173a0872b29_donut-triple-cocoa.webp',        'public/images/donuts/triple-cocoa.webp'],
  [CDN + '6af9e10ad73ae5b7c4dcffab_donut-cookies-and-cream.webp',   'public/images/donuts/cookies-and-cream.webp'],
  [CDN + '6af9e10ad73ae5b7c4dcffe7_donut-dark-orange.webp',         'public/images/donuts/dark-orange.webp'],
  // social + icons
  [CDN + '6afa0aafeee721d755edec4b_dunkly-og.jpg',       'public/og/dunkly-og.jpg'],
  [CDN + '6afa13fa17056e56fe480dbe_dunkly-icon-512.png', 'src/app/icon.png'],
  [CDN + '6afa13fa17056e56fe480dbe_dunkly-icon-512.png', 'src/app/apple-icon.png'],
  // fonts
  [FONTS + '6af9e1584e5593646c11a9f5-BagelFatOne-Regular.woff2', 'src/fonts/BagelFatOne-Regular.woff2'],
  [FONTS + '6af9e1584689f4bf779d63c6-Outfit-400.woff2',          'src/fonts/Outfit-400.woff2'],
  [FONTS + '6af9e1584689f4bf779d63da-Outfit-500.woff2',          'src/fonts/Outfit-500.woff2'],
  [FONTS + '6af9e15802f5f728bcb68d20-Outfit-600.woff2',          'src/fonts/Outfit-600.woff2'],
  [FONTS + '6af9e15807e94c8f8e2b96b3-Outfit-700.woff2',          'src/fonts/Outfit-700.woff2'],
  [FONTS + '6af9e15907e94c8f8e2b96cd-Outfit-800.woff2',          'src/fonts/Outfit-800.woff2'],
];

for (const [url, out] of assets) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, Buffer.from(await res.arrayBuffer()));
  console.log('✓', out);
}
```

Add to `package.json`: `"assets": "node scripts/download-assets.mjs"`.

### 5.3 Inline SVG icons — `src/components/ui/Icons.tsx`

```tsx
import type { SVGProps } from 'react';

/** Webflow commerce cart icon (17×17), fill = currentColor */
export function CartIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="17" height="17" viewBox="0 0 17 17" aria-hidden {...props}>
      <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
        <path
          fill="currentColor"
          fillRule="nonzero"
          d="M2.60592789,2 L0,2 L0,0 L4.39407211,0 L4.84288393,4 L16,4 L16,9.93844589 L3.76940945,12.3694378 L2.60592789,2 Z M15.5,17 C14.6715729,17 14,16.3284271 14,15.5 C14,14.6715729 14.6715729,14 15.5,14 C16.3284271,14 17,14.6715729 17,15.5 C17,16.3284271 16.3284271,17 15.5,17 Z M5.5,17 C4.67157288,17 4,16.3284271 4,15.5 C4,14.6715729 4.67157288,14 5.5,14 C6.32842712,14 7,14.6715729 7,15.5 C7,16.3284271 6.32842712,17 5.5,17 Z"
        />
      </g>
    </svg>
  );
}

/** Webflow commerce close "X" (16×16), fill #333 exactly like the original */
export function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden {...props}>
      <polygon
        fill="#333333"
        points="6.23223305 8 0.616116524 13.6161165 2.38388348 15.3838835 8 9.76776695 13.6161165 15.3838835 15.3838835 13.6161165 9.76776695 8 15.3838835 2.38388348 13.6161165 0.616116524 8 6.23223305 2.38388348 0.616116524 0.616116524 2.38388348 6.23223305 8"
      />
    </svg>
  );
}

/** 9 half‑ellipse "scallops" (160×64 each) across 1440 — stretched with preserveAspectRatio="none" */
export const SCALLOP_PATH =
  'M0 64 A80 64 0 0 1 160 64 A80 64 0 0 1 320 64 A80 64 0 0 1 480 64 A80 64 0 0 1 640 64 A80 64 0 0 1 800 64 A80 64 0 0 1 960 64 A80 64 0 0 1 1120 64 A80 64 0 0 1 1280 64 A80 64 0 0 1 1440 64 L1440 65 L0 65 Z';
```

---

## 6. Design tokens & `globals.css`

### 6.1 Token reference (from the original `:root` + per‑breakpoint `body` overrides)

| Token | Desktop | ≤991 | ≤767 |
|---|---|---|---|
| cream | `#fff3e3` | | |
| cocoa (text, borders, shadows) | `#3b1e12` | | |
| caramel | `#f2a541` | | |
| pink | `#f9b9cf` | | |
| sprinkle (hot pink) | `#ff5c9a` | | |
| white | `#ffffff` | | |
| cream‑tint (footer form bg) | `#fff3e314` | | |
| cream‑line (footer dividers) | `#fff3e359` | | |
| body text size | 17px | 17px | **16px** |
| lead text size | 20px | **19px** | **18px** |
| radius small | 22px | 22px | **18px** |
| radius card | 32px | **28px** | **24px** |
| pill radius | 999px | | |
| page side padding | `clamp(20px, 4vw, 48px)` | | |
| section padding top | `clamp(72px, 10vw, 130px)` | | |
| section padding bottom | `clamp(96px, 12vw, 150px)` | | |
| content max‑width | 1104px | | |
| nav/footer max‑width | 1344px | | |
| `heading_page` size | `clamp(64px, 10vw, 140px)` | | |
| `heading_section` size | `clamp(52px, 8.4vw, 108px)` | | |
| `heading_card` size | `clamp(30px, 3.4vw, 42px)` | | |
| `heading_item` size | `clamp(24px, 2.4vw, 30px)` | | |
| footer title size | `clamp(38px, 4.2vw, 54px)` | | |
| footer wordmark size | `clamp(110px, 25vw, 360px)` | | |
| PDP title size | `clamp(48px, 6vw, 84px)` | | |
| "bouncy" transition ease | `cubic-bezier(.34, 1.56, .64, 1)` | | |

Shadows are **solid offset shadows with no blur** (`0 5px #3b1e12`, `0 8px #3b1e12`, hover `0 18px`, caramel variants for dark elements).

### 6.2 `src/app/globals.css`

```css
@import "tailwindcss";
@import "lenis/dist/lenis.css";

/* ---------- Runtime tokens that change per breakpoint (Webflow body vars) ---------- */
:root {
  --page-pad: clamp(20px, 4vw, 48px);
  --section-top: clamp(72px, 10vw, 130px);
  --section-bottom: clamp(96px, 12vw, 150px);
  --fs-body: 17px;
  --fs-lead: 20px;
  --r-small: 22px;
  --r-card: 32px;
}
@media (max-width: 991px) {
  :root { --fs-lead: 19px; --r-card: 28px; }
}
@media (max-width: 767px) {
  :root { --fs-body: 16px; --fs-lead: 18px; --r-small: 18px; --r-card: 24px; }
}

/* ---------- Tailwind theme ---------- */
@theme {
  /* Webflow breakpoints → max-lg (<992), max-md (<768), max-sm (<480) */
  --breakpoint-*: initial;
  --breakpoint-sm: 480px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 992px;

  --color-cream: #fff3e3;
  --color-cocoa: #3b1e12;
  --color-caramel: #f2a541;
  --color-pink: #f9b9cf;
  --color-sprinkle: #ff5c9a;
  --color-cream-tint: #fff3e314;
  --color-cream-line: #fff3e359;
  --color-cocoa-line: #3b1e1273;

  --container-main: 1104px;
  --container-nav: 1344px;

  /* font-size only (no line-height) — line-heights are set explicitly per element */
  --text-page: clamp(64px, 10vw, 140px);
  --text-section: clamp(52px, 8.4vw, 108px);
  --text-card: clamp(30px, 3.4vw, 42px);
  --text-item: clamp(24px, 2.4vw, 30px);
  --text-footer-title: clamp(38px, 4.2vw, 54px);
  --text-wordmark: clamp(110px, 25vw, 360px);
  --text-pdp: clamp(48px, 6vw, 84px);

  --shadow-cocoa-5: 0 5px 0 0 #3b1e12;
  --shadow-cocoa-8: 0 8px 0 0 #3b1e12;
  --shadow-cocoa-18: 0 18px 0 0 #3b1e12;
  --shadow-caramel-6: 0 6px 0 0 #f2a541;
  --shadow-caramel-8: 0 8px 0 0 #f2a541;
  --shadow-caramel-18: 0 18px 0 0 #f2a541;
  --shadow-drawer: 0 5px 25px 0 #00000040;

  --ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-drawer: cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

@theme inline {
  --font-display: var(--font-bagel), "Bagel Fat One", sans-serif;
  --font-body: var(--font-outfit), Outfit, sans-serif;
  --radius-small: var(--r-small);
  --radius-card: var(--r-card);
  --text-body: var(--fs-body);
  --text-lead: var(--fs-lead);
}

/* ---------- Webflow parity base styles (these matter for pixel accuracy) ---------- */
@layer base {
  html {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
  body {
    background-color: var(--color-cream);
    color: var(--color-cocoa);
    font-family: var(--font-body);
    font-size: 17px;
    line-height: 1.55em;
  }
  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-display);
    font-weight: 400;
    margin: 0;
  }
  /* Webflow gives every <p> margin-bottom:10px and color cocoa — keep it */
  p { margin: 0 0 10px; color: var(--color-cocoa); }
  a { color: var(--color-cocoa); text-decoration: underline; }
  img { display: inline-block; max-width: 100%; vertical-align: middle; }
  button { cursor: pointer; }
  input::placeholder { color: #999; }
}

/* ---------- Anti-flicker (Webflow IX3 parity) ----------
   Elements are hidden until GSAP has applied their "from" state,
   then SiteAnimations adds .anim-ready to <html>. */
html.js:not(.anim-ready) :is([data-anim="nav-bar"], [data-anim^="pdp-"]) {
  visibility: hidden;
}
@media (min-width: 992px) and (prefers-reduced-motion: no-preference) {
  html.js:not(.anim-ready) :is(
    [data-split],
    [data-anim="lead"],
    [data-anim="step-card"],
    [data-anim="box-card"],
    [data-anim="lineup-item"],
    [data-anim="footer-club"],
    [data-anim="footer-cols"],
    [data-anim="footer-donut"]
  ) {
    visibility: hidden;
  }
}
```

> **Tailwind rules for pixel accuracy**
> 1. Use **arbitrary px font sizes** (`text-[17px]`) instead of `text-sm/lg/xl`. Tailwind's named sizes also set a line‑height; the original inherits `line-height: 1.55` from `.page_body`.
> 2. For any element that GSAP animates **and** has a static rotation (sticker, footer donuts), write the rotation as `[transform:rotate(8deg)]`, **not** `rotate-[8deg]`. Tailwind v4's `rotate-*` uses the CSS `rotate` property, which GSAP doesn't read, so the animation would start from the wrong angle.
> 3. `max-lg:` = Webflow "≤991px", `max-md:` = "≤767px", `max-sm:` = "≤479px".

---

## 7. Fonts

`src/lib/fonts.ts`

```ts
import localFont from 'next/font/local';

export const bagel = localFont({
  src: '../fonts/BagelFatOne-Regular.woff2',
  weight: '400',
  style: 'normal',
  display: 'swap',
  variable: '--font-bagel',
});

export const outfit = localFont({
  src: [
    { path: '../fonts/Outfit-400.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/Outfit-500.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/Outfit-600.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/Outfit-700.woff2', weight: '700', style: 'normal' },
    { path: '../fonts/Outfit-800.woff2', weight: '800', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-outfit',
});
```

(Alternative: `next/font/google` with `Bagel_Fat_One` and `Outfit` — same families, but the self‑hosted files guarantee identical glyph metrics.)

---

## 8. Content data

All copy is verbatim from the live site (lower‑case on purpose — headings are upper‑cased by CSS).

`src/lib/data.ts`

```ts
export type Variant = 'cream' | 'pink' | 'caramel' | 'cocoa' | 'white';

const D = '/images/donuts';

export const navLeft = [
  { label: 'shop', href: '/shop' },
  { label: 'build a box', href: '/build-a-box' },
  { label: 'our story', href: '/our-story' },
];
export const navRight = [
  { label: 'delivery', href: '/delivery' },
  { label: 'contact', href: '/contact' },
  { label: 'find a shop', href: '/find-a-shop' },
];
export const mobileMenu = [
  { label: 'shop', href: '/shop' },
  { label: 'build a box', href: '/build-a-box' },
  { label: 'our story', href: '/our-story' },
  { label: 'delivery', href: '/delivery' },
  { label: 'find a shop', href: '/find-a-shop' },
  { label: 'contact', href: '/contact' },
];
export const menuPill = 'order by 2pm · lands warm same-day';

export const hero = {
  pill: 'pick · pack · dunk',
  title: 'build a box',
  lead: 'Three sizes, eight flavours and zero rules. Mix and match until it feels right.',
};

export const steps = [
  { n: 1, title: 'pick a size', text: 'Six for you, a dozen to share or the party box for the whole crew.', variant: 'pink' },
  { n: 2, title: 'choose a mix', text: "Go chef's pick, all chocolate or fruity, or leave us a note with your exact line-up.", variant: 'caramel' },
  { n: 3, title: 'get it warm', text: 'Order by 2pm and your box lands warm the same day.', variant: 'white' },
] as const;

export const boxes = [
  {
    slug: 'the-six', name: 'the six', price: '$24', note: 'the everyday fix · 6 donuts', variant: 'cream', sticker: null,
    back: { src: `${D}/sprinkle-party.webp`, alt: 'Sprinkle party donut with pink and cream sprinkles' },
    front: { src: `${D}/classic-double-dark.webp`, alt: 'Box of six donuts' },
  },
  {
    slug: 'the-dozen', name: 'the dozen', price: '$44', note: 'save $10 · 12 donuts', variant: 'caramel', sticker: 'most loved ♥',
    back: { src: `${D}/salted-caramel.webp`, alt: 'Salted caramel donut with caramel ribbons' },
    front: { src: `${D}/hazelnut-crunch.webp`, alt: 'Box of twelve donuts' },
  },
  {
    slug: 'the-party', name: 'the party', price: '$82', note: 'save $26 · serves 12', variant: 'cocoa', sticker: null,
    back: { src: `${D}/cookies-and-cream.webp`, alt: 'Cookies and cream donut with cookie crumble' },
    front: { src: `${D}/triple-cocoa.webp`, alt: 'Party box of twenty-four donuts' },
  },
] as const;

export const pickASize = { pill: 'step one', title: 'pick a size' };

export const lineup = {
  pill: 'step two',
  title: 'the line-up',
  lead: 'Eight flavours, all dunked twice. Mention your favourites in the order note.',
  items: [
    { name: 'classic double dark', src: `${D}/classic-double-dark.webp`, alt: 'Classic double dark donut' },
    { name: 'hazelnut crunch', src: `${D}/hazelnut-crunch.webp`, alt: 'Hazelnut crunch donut' },
    { name: 'strawberry dip', src: `${D}/strawberry-dip.webp`, alt: 'Strawberry dip donut' },
    { name: 'sprinkle party', src: `${D}/sprinkle-party.webp`, alt: 'Sprinkle party donut' },
    { name: 'salted caramel', src: `${D}/salted-caramel.webp`, alt: 'Salted caramel donut' },
    { name: 'triple cocoa', src: `${D}/triple-cocoa.webp`, alt: 'Triple cocoa donut' },
    { name: 'cookies & cream', src: `${D}/cookies-and-cream.webp`, alt: 'Cookies and cream donut' },
    { name: 'dark orange', src: `${D}/dark-orange.webp`, alt: 'Dark orange donut' },
  ],
};

export const footer = {
  pill: 'the dunk club',
  title: 'First dibs on every fresh drop.',
  text: 'New flavours, secret menus and a free donut on your birthday. No spam, just sprinkles.',
  placeholder: 'your@email.com',
  submit: 'sign me up',
  success: "you're in the dunk club! watch your inbox for the next drop.",
  error: "hmm, that didn't go through. check your email and try again.",
  cols: [
    { title: 'shop', links: [
      { label: 'all donuts', href: '/shop' },
      { label: 'build a box', href: '/build-a-box' },
      { label: 'delivery', href: '/delivery' },
    ]},
    { title: 'dunkly', links: [
      { label: 'our story', href: '/our-story' },
      { label: 'find a shop', href: '/find-a-shop' },
      { label: 'contact us', href: '/contact' },
    ]},
    { title: 'help', links: [
      { label: 'faq', href: '/delivery' },
      { label: 'privacy', href: '/privacy-policy' },
      { label: 'terms', href: '/terms' },
      { label: 'instructions', href: '/instructions' },
      { label: 'style guide', href: '/style-guide' },
      { label: 'licenses', href: '/licenses' },
      { label: 'changelog', href: '/changelog' },
    ]},
  ],
  tagline: "life's better when it's",
  wordmark: 'dunkly',
  donuts: [
    { src: `${D}/strawberry-dip.webp`, alt: 'Strawberry dip donut with freeze-dried berries' },
    { src: `${D}/salted-caramel.webp`, alt: 'Salted caramel donut with caramel ribbons' },
    { src: `${D}/sprinkle-party.webp`, alt: 'Sprinkle party donut with pink and cream sprinkles' },
  ],
  copyright: '© 2026 dunkly donut co.',
  social: [
    { label: 'instagram', href: 'https://www.instagram.com/' },
    { label: 'tiktok', href: 'https://www.tiktok.com/' },
    { label: 'pinterest', href: 'https://www.pinterest.com/' },
  ],
  bakedNote: 'baked fresh · never frozen',
  poweredBy: { label: 'Powered by Webflow', href: 'https://webflow.com' }, // optional — remove if you like
};

export const products = {
  'the-six': {
    name: 'the six', price: '$ 24.00 USD',
    description: 'The everyday fix. Six donuts, any flavours you like.',
    image: `${D}/classic-double-dark.webp`, mediaBg: '#f9b9cf', badge: null,
    ingredients: 'six donuts of your choice',
  },
  'the-dozen': {
    name: 'the dozen', price: '$ 44.00 USD',
    description: 'Our most loved box. Twelve donuts, save $10.',
    image: `${D}/hazelnut-crunch.webp`, mediaBg: '#f2a541', badge: 'most loved',
    ingredients: 'twelve donuts of your choice',
  },
  'the-party': {
    name: 'the party', price: '$ 82.00 USD',
    description: 'Twenty-four donuts for the whole crew, save $26. Serves 12.',
    image: `${D}/triple-cocoa.webp`, mediaBg: '#fff3e3', badge: null,
    ingredients: 'twenty-four donuts of your choice',
  },
} as const;
export type ProductSlug = keyof typeof products;

export const productShared = {
  back: '← back to the shop',
  mixLabel: 'mix',
  mixPlaceholder: 'Select mix',
  mixOptions: ["chef's pick", 'chocolate lover', 'fruity fan'],
  qtyLabel: 'Quantity',
  addToCart: 'Add to Cart',
  allergens: 'wheat, milk, egg, soy, may contain tree nuts',
  delivery: 'Order by 2pm for same-day delivery, warm in an insulated box.',
};

export const seo = {
  buildABox: {
    title: 'Build a Box of Donuts – Mix Your Flavours | Dunkly',
    description:
      'Pick a box of 6, 12 or the 24-piece party box and mix any Dunkly flavours you like. Every donut is baked at 5am, dunked twice and delivered warm the same day.',
  },
};
```

---

## 9. GSAP setup, providers & root layout

### 9.1 `src/lib/gsap.ts`

```ts
'use client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  // shared animation code targets elements that only exist on some pages
  gsap.config({ nullTargetWarn: false });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
```

### 9.2 Smooth scroll — `src/components/providers/SmoothScroll.tsx`

Matches the original custom code: *"Smooth scroll: desktop mouse/trackpad only, off for touch and reduced motion. Pause page scrolling while the cart drawer is open."*

```tsx
'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';

const LenisCtx = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisCtx);

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    const l = new Lenis({
      lerp: 0.1,             // original
      wheelMultiplier: 0.9,  // original
      smoothWheel: true,
      syncTouch: false,
      anchors: true,
      autoRaf: false,
    });
    l.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    setLenis(l);

    return () => {
      gsap.ticker.remove(raf);
      l.destroy();
      setLenis(null);
    };
  }, []);

  // reset scroll on client-side navigation
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);

  return <LenisCtx.Provider value={lenis}>{children}</LenisCtx.Provider>;
}
```

### 9.3 UI state (menu + cart) — `src/components/providers/UIProvider.tsx`

```tsx
'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useLenis } from './SmoothScroll';

type UI = {
  menuOpen: boolean;
  cartOpen: boolean;
  toggleMenu: () => void;
  openCart: () => void;
  closeCart: () => void;
};
const UICtx = createContext<UI | null>(null);
export const useUI = () => {
  const v = useContext(UICtx);
  if (!v) throw new Error('useUI must be used inside <UIProvider>');
  return v;
};

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const lenis = useLenis();
  const pathname = usePathname();

  const toggleMenu = useCallback(() => setMenuOpen((v) => !v), []);
  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  // pause smooth scroll while the drawer is open (original behaviour)
  useEffect(() => {
    if (cartOpen) lenis?.stop();
    else lenis?.start();
  }, [cartOpen, lenis]);

  // Webflow reloads the page on navigation, so menu/cart reset — mimic that
  useEffect(() => {
    setMenuOpen(false);
    setCartOpen(false);
  }, [pathname]);

  // close the mobile menu if the viewport grows to desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 992px)');
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <UICtx.Provider value={{ menuOpen, cartOpen, toggleMenu, openCart, closeCart }}>
      {children}
    </UICtx.Provider>
  );
}
```

### 9.4 Root layout — `src/app/layout.tsx`

```tsx
import type { Metadata } from 'next';
import './globals.css';
import { bagel, outfit } from '@/lib/fonts';
import { SmoothScroll } from '@/components/providers/SmoothScroll';
import { UIProvider } from '@/components/providers/UIProvider';
import { SiteAnimations } from '@/components/animation/SiteAnimations';
import { Nav } from '@/components/layout/Nav';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'), // change to your domain
  title: 'Dunkly',
  openGraph: { images: ['/og/dunkly-og.jpg'], type: 'website' },
  twitter: { card: 'summary_large_image' },
};

// Adds .js immediately (before paint) so the anti-flicker CSS can hide animated
// elements; a 3s fallback reveals everything if JS/GSAP fails.
const ANTI_FLICKER = `document.documentElement.classList.add('js');setTimeout(function(){document.documentElement.classList.add('anim-ready')},3000);`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bagel.variable} ${outfit.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: ANTI_FLICKER }} />
      </head>
      <body>
        <SmoothScroll>
          <UIProvider>
            {/* .page_body */}
            <div className="bg-cream font-body text-body leading-[1.55] text-cocoa">
              <Nav />
              {/* .page_main */}
              <main className="relative overflow-x-clip">{children}</main>
              <Footer />
            </div>
            <CartDrawer />
            <SiteAnimations />
          </UIProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
```

`src/app/page.tsx`

```tsx
import { redirect } from 'next/navigation';
export default function Home() {
  redirect('/build-a-box');
}
```

---

## 10. Shared components

### 10.1 `PillLabel` — `src/components/ui/PillLabel.tsx`

Original `.pill_label`: 2px cocoa border, 999px radius, `15px / 700 / line-height 1.2 / letter-spacing .04em`, padding `8px 16px`, `inline-flex`. Default bg white; variants cream / pink / caramel.

```tsx
import { cn } from '@/lib/cn';

const bg = { white: 'bg-white', cream: 'bg-cream', pink: 'bg-pink', caramel: 'bg-caramel' } as const;

export function PillLabel({ children, variant = 'white' }: { children: React.ReactNode; variant?: keyof typeof bg }) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border-2 border-cocoa px-4 py-2 text-[15px] font-bold leading-[1.2] tracking-[.04em] text-cocoa',
        bg[variant],
      )}
    >
      {children}
    </div>
  );
}
```

### 10.2 `ScallopEdge` — `src/components/ui/ScallopEdge.tsx`

Original `.scallop_edge`: `position:absolute; top:-64px; left:0; right:0; height:65px; pointer-events:none`, color = the section's own background, SVG fill `currentColor`. It sits on top of the previous section so the scallops "bite" into it.

```tsx
import { cn } from '@/lib/cn';
import { SCALLOP_PATH } from './Icons';

const color = { pink: 'text-pink', cream: 'text-cream', cocoa: 'text-cocoa', caramel: 'text-caramel', sprinkle: 'text-sprinkle' } as const;

export function ScallopEdge({ variant }: { variant: keyof typeof color }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-x-0 -top-16 h-[65px]', color[variant])}>
      <svg width="100%" height="100%" viewBox="0 0 1440 65" preserveAspectRatio="none">
        <path d={SCALLOP_PATH} fill="currentColor" />
      </svg>
    </div>
  );
}
```

### 10.3 Navbar — `src/components/layout/Nav.tsx`

Original structure & CSS:

| Element | Desktop (≥992) | ≤991 | ≤479 |
|---|---|---|---|
| `header.nav_wrap` | `fixed; top 0; left/right 0; z-index 100; padding-top 16px; padding-x var(--page-pad)` | | |
| `nav.nav_bar` | `grid 1fr auto 1fr; align center; column-gap 24px; max-width 1344px; height 72px; margin auto; padding 0 12px 0 28px; border 2px cocoa; radius var(--r-small); bg cream; box-shadow 0 5px #3b1e12; z-index 2; relative` | `display flex; justify between; column-gap 10px; padding-left 22px` | `height 64px; padding 0 8px 0 16px` |
| `.nav_links` (left) | `flex; gap 28px` | hidden | |
| `.nav_logo` "dunkly" | Bagel 42px, lh 1, no underline | 36px | 32px |
| `.nav_links.is-right` | `flex; justify-end; gap 28px` (links + cart) | stays visible, `margin-left:auto`, links hidden | |
| `.nav_link` | Outfit 16px / 600, no underline; hover underline 2px, offset 5px | hidden | |
| `.nav_menu-btn` | hidden | `flex col center; gap 6px; 48×48; round; 2px cocoa border; bg caramel` | 44×44 |
| `.nav_menu-line` | | `18×2px; radius 2px; bg cocoa` (2 lines, no animation) | |

```tsx
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navLeft, navRight } from '@/lib/data';
import { useUI } from '@/components/providers/UIProvider';
import { CartButton } from './CartButton';
import { MobileMenu } from './MobileMenu';

const linkCls =
  'text-[16px] font-semibold text-cocoa no-underline decoration-2 underline-offset-[5px] hover:underline max-lg:hidden';

export function Nav() {
  const pathname = usePathname();
  const { menuOpen, toggleMenu } = useUI();

  return (
    <header className="fixed inset-x-0 top-0 z-[100] px-(--page-pad) pt-4">
      <nav
        data-anim="nav-bar"
        aria-label="Main"
        className="relative z-[2] mx-auto grid h-[72px] max-w-nav grid-cols-[1fr_auto_1fr] items-center gap-x-6 rounded-small border-2 border-cocoa bg-cream pl-7 pr-3 shadow-cocoa-5 max-lg:flex max-lg:justify-between max-lg:gap-x-2.5 max-lg:pl-[22px] max-sm:h-16 max-sm:pl-4 max-sm:pr-2"
      >
        <div className="flex items-center gap-x-7 max-lg:hidden">
          {navLeft.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname === l.href ? 'page' : undefined} className={linkCls}>
              {l.label}
            </Link>
          ))}
        </div>

        <Link
          href="/"
          aria-label="Dunkly home"
          className="font-display text-[42px] leading-none text-cocoa no-underline max-lg:text-[36px] max-sm:text-[32px]"
        >
          dunkly
        </Link>

        <div className="flex items-center justify-end gap-x-7 max-lg:ml-auto">
          {navRight.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname === l.href ? 'page' : undefined} className={linkCls}>
              {l.label}
            </Link>
          ))}
          <CartButton />
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={toggleMenu}
          className="hidden size-12 flex-col items-center justify-center gap-y-1.5 rounded-full border-2 border-cocoa bg-caramel p-0 max-lg:flex max-sm:size-11"
        >
          <span className="h-0.5 w-[18px] rounded-[2px] bg-cocoa" />
          <span className="h-0.5 w-[18px] rounded-[2px] bg-cocoa" />
        </button>
      </nav>

      <MobileMenu />
    </header>
  );
}
```

### 10.4 Mobile menu — `src/components/layout/MobileMenu.tsx`

Original `.nav_menu`: `display:none` (all sizes) until opened; `max-width 1344px; margin 12px auto 0; padding 28px; border 2px cocoa; radius var(--r-small); bg cream; box-shadow 0 5px #3b1e12; z-index 1; relative`. Links: Bagel 30px / lh 1.15 (≤479: 28px), column gap 6px. Pill: `mt 24px; padding 10px 16px; 14px/700; bg pink; 2px border; inline-block`.

**Animation (IX3 timeline `t-8234563a`)** — click odd → play, click even → reverse:
`set display:block` → `from { y: -16, opacity: 0 }`, `duration 0.4`, `ease power3.out`.

```tsx
'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { mobileMenu, menuPill } from '@/lib/data';
import { useUI } from '@/components/providers/UIProvider';
import { gsap, useGSAP } from '@/lib/gsap';

export function MobileMenu() {
  const { menuOpen } = useUI();
  const ref = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useGSAP(() => {
    tl.current = gsap
      .timeline({ paused: true })
      .set(ref.current, { display: 'block' })
      .from(ref.current, { y: -16, opacity: 0, duration: 0.4, ease: 'power3.out' });
  });

  useEffect(() => {
    if (menuOpen) tl.current?.play();
    else tl.current?.reverse();
  }, [menuOpen]);

  return (
    <div
      ref={ref}
      className="relative z-[1] mx-auto mt-3 hidden max-w-nav rounded-small border-2 border-cocoa bg-cream p-7 shadow-cocoa-5"
    >
      <div className="flex flex-col gap-y-1.5">
        {mobileMenu.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="font-display text-[30px] leading-[1.15] text-cocoa no-underline max-sm:text-[28px]"
          >
            {l.label}
          </Link>
        ))}
      </div>
      <div className="mt-6 inline-block rounded-full border-2 border-cocoa bg-pink px-4 py-2.5 text-[14px] font-bold">
        {menuPill}
      </div>
    </div>
  );
}
```

### 10.5 Cart button — `src/components/layout/CartButton.tsx`

Original `.cart_open`: 48×48 circle, 2px cocoa border, bg pink, cocoa icon. The Webflow base keeps `margin-right: 8px` on the icon, so **the icon sits 4px left of centre** — keep it. Badge `.cart_count`: `absolute; top -6px; right -6px; min-width 22px; height 22px; padding 0 5px; radius 999px; bg cocoa; color cream; 12px/700; line-height 22px; centered`.

```tsx
'use client';
import { useUI } from '@/components/providers/UIProvider';
import { CartIcon } from '@/components/ui/Icons';

export function CartButton() {
  const { openCart } = useUI();
  return (
    <button
      type="button"
      aria-label="Open cart"
      onClick={openCart}
      className="relative flex size-12 items-center justify-center rounded-full border-2 border-cocoa bg-pink p-0 text-cocoa"
    >
      <CartIcon className="mr-2" />
      <span className="absolute -right-1.5 -top-1.5 h-[22px] min-w-[22px] rounded-full bg-cocoa px-[5px] text-center text-[12px] font-bold leading-[22px] text-cream">
        0
      </span>
    </button>
  );
}
```

### 10.6 Cart drawer (UI only) — `src/components/layout/CartDrawer.tsx`

Original (Webflow "rightSidebar" cart):

| Part | Styles |
|---|---|
| Overlay `.w-commerce-commercecartcontainerwrapper` | `fixed; inset 0; z-index 1001; bg rgba(0,0,0,.8); display flex; justify-content flex-end; align-items stretch` |
| Drawer `.cart_drawer` | `flex column; width 100%; min-width 320px; max-width 440px; overflow auto; bg cream; border-left 2.5px cocoa; box-shadow 0 5px 25px rgba(0,0,0,.25)` |
| Header `.cart_header` | `flex; justify between; align center; padding 24px 20px 20px 28px; bg pink; border-bottom 2px cocoa` |
| Heading `.cart_heading` "your box" | Bagel 30px / 400 / lh 1 |
| Close | 16×16 X, fill `#333` |
| Empty `.cart_empty` | `flex:1; center; padding 48px 28px; 17px/600; text-center` — "your box is empty. go grab some donuts!" |
| Open animation | overlay `opacity 0→1, 300ms`; drawer `translateX(100%)→0, 300ms cubic-bezier(.25,.46,.45,.94)` (= GSAP `power1.out`) |

Item row / footer styles (for later, if you add a real cart): item image `72×72; radius 16px; 2px border; bg pink; object-contain`, name Bagel 20px lh 1.1, qty input `60×44; radius 12px; 2px border; bg white; 600`, remove link `14px/600; underline offset 3; opacity .7 → 1 on hover`, footer `border-top 2px; padding 20px 28px 24px`, subtotal `18px/700; mb 16px`, checkout button = `.atc_button` (see §12).

```tsx
'use client';
import { useEffect, useRef } from 'react';
import { useUI } from '@/components/providers/UIProvider';
import { CloseIcon } from '@/components/ui/Icons';
import { gsap, useGSAP } from '@/lib/gsap';

export function CartDrawer() {
  const { cartOpen, closeCart } = useUI();
  const wrap = useRef<HTMLDivElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useGSAP(() => {
    tl.current = gsap
      .timeline({ paused: true })
      .set(wrap.current, { display: 'flex' })
      .fromTo(wrap.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power1.inOut' }, 0)
      .fromTo(drawer.current, { xPercent: 100 }, { xPercent: 0, duration: 0.3, ease: 'power1.out' }, 0);
  });

  useEffect(() => {
    if (cartOpen) {
      tl.current?.play();
      closeBtn.current?.focus();
    } else {
      tl.current?.reverse();
    }
  }, [cartOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeCart();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeCart]);

  return (
    <div
      ref={wrap}
      onClick={(e) => e.target === e.currentTarget && closeCart()}
      className="fixed inset-0 z-[1001] hidden flex-row items-stretch justify-end bg-black/80"
    >
      <div
        ref={drawer}
        role="dialog"
        aria-modal="true"
        aria-label="Your box"
        data-lenis-prevent
        className="flex w-full min-w-[320px] max-w-[440px] flex-col overflow-auto border-l-[2.5px] border-cocoa bg-cream font-body text-cocoa shadow-drawer"
      >
        <div className="relative flex flex-none items-center justify-between border-b-2 border-cocoa bg-pink pb-5 pl-7 pr-5 pt-6">
          <h4 className="font-display text-[30px] font-normal leading-none">your box</h4>
          <button ref={closeBtn} type="button" aria-label="Close cart" onClick={closeCart} className="size-4 p-0">
            <CloseIcon />
          </button>
        </div>

        <div className="flex flex-1 flex-col">
          <div className="flex flex-1 items-center justify-center px-7 py-12 text-center text-[17px] font-semibold">
            <div aria-label="This cart is empty">your box is empty. go grab some donuts!</div>
          </div>
        </div>
      </div>
    </div>
  );
}
```

### 10.7 Footer — `src/components/layout/Footer.tsx`

Original CSS:

| Element | Desktop | ≤991 | ≤767 | ≤479 |
|---|---|---|---|---|
| `footer.footer_wrap` | `relative; z 3; bg cocoa; color cream; padding 110px var(--page-pad) 40px` | | `padding-top 96px` | |
| scallop | cocoa, `top -64px` | | | |
| `.footer_container` | `max-width 1344px; margin auto` | | | |
| `.footer_top` | `grid 1.1fr 1fr; gap 56px (row) 72px (col)` | `1 column` | | |
| `.footer_club` | `flex col; align start; gap 18px` | | | |
| `.footer_title` | Bagel `clamp(38px,4.2vw,54px)`, lh 1, cream, max‑w 520 | | | |
| `.footer_text` | 18px/500, lh 1.5, cream, max‑w 440 (+10px p margin) | | | |
| `.footer_form-wrap` | `width 100%; max-width 480px; margin-top 8px` | | | |
| `.footer_form` | `flex; padding 6px; 2px cream border; radius 999px; bg #fff3e314` | | | `flex col; gap 6px; radius var(--r-small)` |
| `.footer_input` | `height 52px; grow; bg transparent; no border; padding 8px 12px 8px 18px; 17px/500; cream; placeholder #999` | | | |
| `.footer_submit` | `height 52px; padding 0 24px; 2px cocoa border; radius 999px; bg pink; cocoa; 17px/700` | | | `width 100%` |
| `.footer_cols` | `grid 3 cols; gap 32px` | | | `2 cols` |
| `.footer_col` | `flex col; align start; gap 12px` | | | |
| `.footer_col-title` | pink, 13px/700, uppercase, tracking .14em, mb 6px | | | |
| `.footer_link` | cream 18px/500, no underline; hover pink + underline 2px offset 5px | | | |
| `.footer_brand` | `relative; flex col center; mt 96px; pt 24px; border-top 2px #fff3e359` | `mt 72px` | | |
| `.footer_tagline` | cream, lead size, 600 | | | |
| `.footer_wordmark` | pink Bagel `clamp(110px,25vw,360px)`, lh .9, tracking −.02em | | | |
| `.footer_donut` | `absolute; width clamp(80px,11vw,160px)` · is‑1 `top 14%; left 4%; rotate(-18deg)` · is‑2 `bottom 4%; left 46%; rotate(12deg)` · is‑3 `top 10%; right 4%; rotate(24deg)` | | | is‑2 hidden |
| `.footer_bottom` | `flex wrap; justify between; align center; gap 12px 24px; mt 32px; pt 24px; border-top 2px #fff3e359` | | `flex col; align start` | |
| `.footer_small` | cream 15px/500 | | | |
| `.footer_social` / link | `flex; gap 20px` · cream 15px/700, hover pink | | | |

The newsletter form is UI‑only: on submit it hides the form and shows the success box (same as Webflow's `.w-form-done`).

```tsx
'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { footer } from '@/lib/data';
import { PillLabel } from '@/components/ui/PillLabel';
import { ScallopEdge } from '@/components/ui/ScallopEdge';
import { cn } from '@/lib/cn';

const donutPos = [
  'left-[4%] top-[14%] [transform:rotate(-18deg)]',
  'bottom-[4%] left-[46%] [transform:rotate(12deg)] max-sm:hidden',
  'right-[4%] top-[10%] [transform:rotate(24deg)]',
];

export function Footer() {
  const [done, setDone] = useState(false);

  return (
    <footer className="relative z-[3] bg-cocoa px-(--page-pad) pb-10 pt-[110px] text-cream max-md:pt-24">
      <ScallopEdge variant="cocoa" />
      <div className="mx-auto max-w-nav">
        {/* top */}
        <div data-anim="footer-top" className="grid grid-cols-[1.1fr_1fr] gap-x-[72px] gap-y-14 max-lg:grid-cols-1">
          <div data-anim="footer-club" className="flex flex-col items-start gap-y-[18px]">
            <PillLabel variant="pink">{footer.pill}</PillLabel>
            <h2 className="max-w-[520px] font-display text-footer-title font-normal leading-none text-cream">
              {footer.title}
            </h2>
            <p className="max-w-[440px] text-[18px] font-medium leading-[1.5] text-cream">{footer.text}</p>

            <div className="mt-2 w-full max-w-[480px]">
              {!done ? (
                <form
                  aria-label="Dunk Club"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setDone(true);
                  }}
                  className="flex w-full rounded-full border-2 border-cream bg-cream-tint p-1.5 max-sm:flex-col max-sm:gap-y-1.5 max-sm:rounded-small"
                >
                  <input
                    type="email"
                    name="email"
                    required
                    aria-label="Email address"
                    placeholder={footer.placeholder}
                    className="h-[52px] min-w-0 grow border-none bg-transparent py-2 pl-[18px] pr-3 text-[17px] font-medium text-cream outline-none"
                  />
                  <button
                    type="submit"
                    className="h-[52px] rounded-full border-2 border-cocoa bg-pink px-6 text-[17px] font-bold text-cocoa max-sm:w-full"
                  >
                    {footer.submit}
                  </button>
                </form>
              ) : (
                <div role="region" aria-label="Dunk Club success" className="rounded-small border-2 border-cocoa bg-pink px-5 py-4 text-left text-[16px] font-bold text-cocoa">
                  {footer.success}
                </div>
              )}
            </div>
          </div>

          <div data-anim="footer-cols" className="grid grid-cols-3 gap-8 max-sm:grid-cols-2">
            {footer.cols.map((col) => (
              <div key={col.title} className="flex flex-col items-start gap-y-3">
                <div className="mb-1.5 text-[13px] font-bold uppercase tracking-[.14em] text-pink">{col.title}</div>
                {col.links.map((l) => (
                  <Link
                    key={l.label}
                    href={l.href}
                    className="text-[18px] font-medium text-cream no-underline decoration-2 underline-offset-[5px] hover:text-pink hover:underline"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* brand */}
        <div className="relative mt-24 flex flex-col items-center border-t-2 border-cream-line pt-6 max-lg:mt-[72px]">
          <div className="text-lead font-semibold text-cream">{footer.tagline}</div>
          <div data-split="wordmark" className="font-display text-wordmark leading-[.9] tracking-[-.02em] text-pink">
            {footer.wordmark}
          </div>
          {footer.donuts.map((d, i) => (
            <Image
              key={d.src}
              src={d.src}
              alt={d.alt}
              width={800}
              height={800}
              sizes="(max-width: 800px) 100vw, 800px"
              data-anim="footer-donut"
              data-hover="grow"
              className={cn('absolute h-auto w-[clamp(80px,11vw,160px)]', donutPos[i])}
            />
          ))}
        </div>

        {/* bottom */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t-2 border-cream-line pt-6 max-md:flex-col max-md:items-start">
          <div className="text-[15px] font-medium text-cream">{footer.copyright}</div>
          <div className="flex gap-x-5">
            {footer.social.map((s) => (
              <a key={s.label} href={s.href} className="text-[15px] font-bold text-cream no-underline hover:text-pink">
                {s.label}
              </a>
            ))}
          </div>
          <div className="text-[15px] font-medium text-cream">{footer.bakedNote}</div>
          <a href={footer.poweredBy.href} className="text-[15px] font-bold text-cream no-underline hover:text-pink">
            {footer.poweredBy.label}
          </a>
        </div>
      </div>
    </footer>
  );
}
```

---

## 11. Page: `/build-a-box`

Section order (top → bottom):

1. **Hero** `section.page_hero-center.is-cream` — pill, H1 "BUILD A BOX", lead, 3 step cards
2. **Pick a size** `section.section_wrap.is-pink` — pink scallop edge, pill "step one", H2 "PICK A SIZE", 3 box cards
3. **The line‑up** `section.section_wrap.is-cream` — cream scallop edge, pill "step two", H2 "THE LINE‑UP", lead, 8 flavour tiles
4. **Footer** (shared)

### 11.1 Route — `src/app/build-a-box/page.tsx`

```tsx
import type { Metadata } from 'next';
import { seo } from '@/lib/data';
import { BuildHero } from '@/components/build-a-box/BuildHero';
import { PickASize } from '@/components/build-a-box/PickASize';
import { LineUp } from '@/components/build-a-box/LineUp';

export const metadata: Metadata = {
  title: seo.buildABox.title,
  description: seo.buildABox.description,
  openGraph: { title: seo.buildABox.title, description: seo.buildABox.description, images: ['/og/dunkly-og.jpg'], type: 'website' },
  twitter: { card: 'summary_large_image', title: seo.buildABox.title, description: seo.buildABox.description },
};

export default function BuildABoxPage() {
  return (
    <>
      <BuildHero />
      <PickASize />
      <LineUp />
    </>
  );
}
```

### 11.2 Hero + steps — `src/components/build-a-box/BuildHero.tsx`

| Element | Styles |
|---|---|
| `section.page_hero-center` | `relative; flex col; align center; row-gap 22px; text-center; bg cream; padding 160px var(--page-pad) 150px` · ≤991 `140px / 130px` · ≤479 `120px / 110px` |
| H1 `.heading_page` | Bagel `clamp(64px,10vw,140px)`, uppercase, lh .9, margin 0 |
| `.page_hero-lead.is-center` | `max-width 480px; margin-x auto; var(--fs-lead) / 500 / lh 1.45` (+ p margin‑bottom 10px) |
| `.steps_grid` | `grid 3 cols; gap 20px; width 100%; max-width 1104px; margin-top 40px; text-left` · ≤991 `1 col` |
| `.step_card` | `flex col; align start; row-gap 12px; padding 28px 28px 30px; border 2.5px cocoa; radius var(--r-card); box-shadow 0 8px #3b1e12` · bg pink / caramel / white |
| `.step_num` | `56×56 circle; bg cocoa; cream; Bagel 26px lh 1; mb 4px` |
| `.heading_item` (h2) | Bagel `clamp(24px,2.4vw,30px)`, lh 1.05 |
| `.step_text` | 17px / 500 / lh 1.5 (+10px p margin) |

```tsx
import { hero, steps } from '@/lib/data';
import { PillLabel } from '@/components/ui/PillLabel';
import { cn } from '@/lib/cn';

const stepBg = { pink: 'bg-pink', caramel: 'bg-caramel', white: 'bg-white' } as const;

export function BuildHero() {
  return (
    <section className="relative flex flex-col items-center gap-y-[22px] bg-cream px-(--page-pad) pb-[150px] pt-40 text-center text-cocoa max-lg:pb-[130px] max-lg:pt-[140px] max-sm:pb-[110px] max-sm:pt-[120px]">
      <PillLabel variant="pink">{hero.pill}</PillLabel>

      <h1 data-split="heading" className="font-display text-page font-normal uppercase leading-[.9]">
        {hero.title}
      </h1>

      <p data-anim="lead" className="mx-auto max-w-[480px] text-lead font-medium leading-[1.45]">
        {hero.lead}
      </p>

      <div
        data-anim="steps-grid"
        className="mt-10 grid w-full max-w-main grid-cols-3 gap-5 text-left max-lg:grid-cols-1"
      >
        {steps.map((s) => (
          <div
            key={s.n}
            data-anim="step-card"
            data-hover="lift"
            className={cn(
              'flex flex-col items-start gap-y-3 rounded-card border-[2.5px] border-cocoa px-7 pb-[30px] pt-7 shadow-cocoa-8',
              stepBg[s.variant],
            )}
          >
            <div className="mb-1 flex size-14 items-center justify-center rounded-full bg-cocoa font-display text-[26px] leading-none text-cream">
              {s.n}
            </div>
            <h2 className="font-display text-item font-normal leading-[1.05]">{s.title}</h2>
            <p className="text-[17px] font-medium leading-[1.5]">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
```

### 11.3 Box card — `src/components/build-a-box/BoxCard.tsx`

| Element | Desktop | ≤767 | ≤479 |
|---|---|---|---|
| `a.box_card` | `relative; flex col; overflow visible; border 2.5px cocoa; radius var(--r-card); box-shadow 0 8px #3b1e12; transition box-shadow .35s cubic-bezier(.34,1.56,.64,1)`; **hover shadow 0 18px** | | |
| variant cream / caramel | bg cream / caramel | | |
| variant cocoa | bg cocoa; text cream; shadow `0 8px #f2a541` → hover `0 18px #f2a541` | | |
| `.box_sticker` (dozen only) "most loved ♥" | `absolute; top -18px; right -14px; z 3; padding 10px 16px; radius 999px; 2px border; bg sprinkle; 15px/800; rotate(8deg)` | | `right 8px` |
| `.box_visual` | `relative; height 240px` | `210px` | |
| `.box_donut` | `absolute; width 190px; height auto` | `170px` | |
| `.box_donut.is-back` | `top 24px; left 14%; rotate(-14deg)` | | `left 4%` |
| `.box_donut.is-front` | `top 44px; right 12%; rotate(10deg)` | | `right 4%` |
| `.box_info` | `flex col; row-gap 10px; padding 8px 28px 28px` | | `padding-x 20px` |
| `.box_row` | `flex; justify between; align baseline; column-gap 12px` | | |
| `h3.heading_card` | Bagel `clamp(30px,3.4vw,42px)`, lh 1 | | |
| `.box_price` | Bagel 36px, lh 1 | | |
| `p.box_note` | 16px / 600 (+10px margin, **color cocoa** — see §15) | | |
| `.box_cta` | `flex; justify between; align center; margin-top 14px; padding 8px 8px 8px 20px; radius 999px; 2px cocoa border; bg cream; cocoa; 17px/700` | | |
| `.box_cta-plus` "+" | `36×36 circle; bg cocoa; cream; 22px/700; lh 1` | | |

```tsx
import Image from 'next/image';
import Link from 'next/link';
import type { boxes } from '@/lib/data';
import { cn } from '@/lib/cn';

type Box = (typeof boxes)[number];

const cardVariant = {
  cream: 'bg-cream shadow-cocoa-8 hover:shadow-cocoa-18',
  caramel: 'bg-caramel shadow-cocoa-8 hover:shadow-cocoa-18',
  cocoa: 'bg-cocoa text-cream shadow-caramel-8 hover:shadow-caramel-18',
} as const;

const imgProps = { width: 800, height: 800, sizes: '(max-width: 800px) 100vw, 800px' };

export function BoxCard({ box }: { box: Box }) {
  return (
    <Link
      href={`/product/${box.slug}`}
      data-anim="box-card"
      data-hover="lift"
      className={cn(
        'relative flex flex-col overflow-visible rounded-card border-[2.5px] border-cocoa text-cocoa no-underline transition-shadow duration-350 ease-bounce',
        cardVariant[box.variant],
      )}
    >
      {box.sticker && (
        <div
          data-anim="sticker"
          className="absolute -right-3.5 -top-[18px] z-[3] rounded-full border-2 border-cocoa bg-sprinkle px-4 py-2.5 text-[15px] font-extrabold text-cocoa [transform:rotate(8deg)] max-sm:right-2"
        >
          {box.sticker}
        </div>
      )}

      <div className="relative h-60 max-md:h-[210px]">
        <Image
          {...imgProps}
          src={box.back.src}
          alt={box.back.alt}
          className="absolute left-[14%] top-6 h-auto w-[190px] [transform:rotate(-14deg)] max-md:w-[170px] max-sm:left-[4%]"
        />
        <Image
          {...imgProps}
          src={box.front.src}
          alt={box.front.alt}
          className="absolute right-[12%] top-11 h-auto w-[190px] [transform:rotate(10deg)] max-md:w-[170px] max-sm:right-[4%]"
        />
      </div>

      <div className="flex flex-col gap-y-2.5 px-7 pb-7 pt-2 max-sm:px-5">
        <div className="flex items-baseline justify-between gap-x-3">
          <h3 className="font-display text-card font-normal leading-none">{box.name}</h3>
          <div className="font-display text-[36px] leading-none">{box.price}</div>
        </div>
        <p className="text-[16px] font-semibold">{box.note}</p>
        <div className="mt-3.5 flex items-center justify-between rounded-full border-2 border-cocoa bg-cream py-2 pl-5 pr-2 text-[17px] font-bold text-cocoa">
          <span>choose box</span>
          <span className="flex size-9 items-center justify-center rounded-full bg-cocoa text-[22px] font-bold leading-none text-cream">
            +
          </span>
        </div>
      </div>
    </Link>
  );
}
```

### 11.4 Section "Pick a size" — `src/components/build-a-box/PickASize.tsx`

Shared section styles (also used by the line‑up):

| Element | Styles |
|---|---|
| `section.section_wrap` | `relative; z 2; padding var(--section-top) var(--page-pad) var(--section-bottom)`; bg = variant |
| `.container_main` | `width 100%; max-width 1104px; margin auto` |
| `.section_head` | `flex col; align center; row-gap 20px; text-center; max-width 760px; margin 0 auto 64px` · ≤991 `mb 48px` |
| `h2.heading_section` | Bagel `clamp(52px,8.4vw,108px)`, uppercase, lh .92 |
| `.box_grid` | `grid 3 cols; gap 24px` · ≤991 `2 cols` · ≤767 `1 col; row-gap 32px` |

```tsx
import { boxes, pickASize } from '@/lib/data';
import { PillLabel } from '@/components/ui/PillLabel';
import { ScallopEdge } from '@/components/ui/ScallopEdge';
import { BoxCard } from './BoxCard';

export function PickASize() {
  return (
    <section className="relative z-[2] bg-pink px-(--page-pad) pb-(--section-bottom) pt-(--section-top) text-cocoa">
      <ScallopEdge variant="pink" />
      <div className="mx-auto w-full max-w-main">
        <div className="mx-auto mb-16 flex max-w-[760px] flex-col items-center gap-y-5 text-center max-lg:mb-12">
          <PillLabel variant="cream">{pickASize.pill}</PillLabel>
          <h2 data-split="heading" className="font-display text-section font-normal uppercase leading-[.92]">
            {pickASize.title}
          </h2>
        </div>

        <div data-anim="box-grid" className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-y-8">
          {boxes.map((b) => (
            <BoxCard key={b.slug} box={b} />
          ))}
        </div>
      </div>
    </section>
  );
}
```

### 11.5 Section "The line‑up" — `src/components/build-a-box/LineUp.tsx`

| Element | Desktop | ≤991 | ≤767 | ≤479 |
|---|---|---|---|---|
| `.section_lead` | `max-width 520px; var(--fs-lead) / 500 / lh 1.45` | | | |
| `.lineup_grid` | `grid 4 cols; gap 20px` | `3 cols` | `2 cols` | |
| `.lineup_item` | `flex col; align center; row-gap 12px; padding 20px 16px 22px; 2px cocoa border; radius var(--r-small); bg white; text-center` | | | |
| `.lineup_img` | `width 100%; max-width 160px; height auto; transition transform .6s cubic-bezier(.34,1.56,.64,1)`; **hover rotate(120deg)** (all breakpoints, pure CSS) | | | |
| `.lineup_name` | Bagel 20px, lh 1.1 | | | 17px |

```tsx
import Image from 'next/image';
import { lineup } from '@/lib/data';
import { PillLabel } from '@/components/ui/PillLabel';
import { ScallopEdge } from '@/components/ui/ScallopEdge';

export function LineUp() {
  return (
    <section className="relative z-[2] bg-cream px-(--page-pad) pb-(--section-bottom) pt-(--section-top) text-cocoa">
      <ScallopEdge variant="cream" />
      <div className="mx-auto w-full max-w-main">
        <div className="mx-auto mb-16 flex max-w-[760px] flex-col items-center gap-y-5 text-center max-lg:mb-12">
          <PillLabel variant="caramel">{lineup.pill}</PillLabel>
          <h2 data-split="heading" className="font-display text-section font-normal uppercase leading-[.92]">
            {lineup.title}
          </h2>
          <p data-anim="lead" className="max-w-[520px] text-lead font-medium leading-[1.45]">
            {lineup.lead}
          </p>
        </div>

        <div data-anim="lineup-grid" className="grid grid-cols-4 gap-5 max-lg:grid-cols-3 max-md:grid-cols-2">
          {lineup.items.map((f) => (
            <div
              key={f.name}
              data-anim="lineup-item"
              data-hover="lift"
              className="flex flex-col items-center gap-y-3 rounded-small border-2 border-cocoa bg-white px-4 pb-[22px] pt-5 text-center"
            >
              <Image
                src={f.src}
                alt={f.alt}
                width={800}
                height={800}
                sizes="(max-width: 800px) 100vw, 800px"
                className="h-auto w-full max-w-40 transition-transform duration-600 ease-bounce hover:rotate-[120deg]"
              />
              <div className="font-display text-[20px] leading-[1.1] max-sm:text-[17px]">{f.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

---

## 12. Page: `/product/[slug]`

Three static pages: `the-six`, `the-dozen`, `the-party`. Only `<main>` content differs from the shared layout.

| Element | Desktop | ≤991 | ≤479 |
|---|---|---|---|
| `section.pdp_section` | `relative; bg cream; padding 150px var(--page-pad) 130px` | `pt 130px` | `pt 112px; pb 100px` |
| `.pdp_grid` (inside `.container_main`) | `grid 2 cols; align start; gap 40px (row) 64px (col)` | `1 col` | |
| `.pdp_media` | `aspect-ratio 1; flex center; padding 40px; 2.5px cocoa border; radius var(--r-card); box-shadow 0 8px #3b1e12; **position sticky; top 120px**`; bg per product (six `#f9b9cf`, dozen `#f2a541`, party `#fff3e3`) | `relative; top 0; max-width 520px` | `padding 24px` |
| `.pdp_img` | `width 100%; max-width 440px` | | |
| `.pdp_badge` (dozen: "most loved") | `absolute; top -18px; right -14px; padding 10px 18px; radius 999px; 2px border; bg sprinkle; 15px/800; rotate(8deg)`; hidden when empty | | |
| `.pdp_info` | `flex col; align start; row-gap 20px` | | |
| `.pdp_back` "← back to the shop" | 15px/700; underline 2px offset 5px | | |
| `h1.pdp_title` | Bagel `clamp(48px,6vw,84px)`, uppercase, lh .92 | | |
| `.pdp_price` | `padding 8px 18px; radius 999px; bg cocoa; cream; 20px/700; lh 1.2` | | |
| `.pdp_desc` | `max-width 480px; var(--fs-lead)/500/lh 1.5` | | |
| `.pdp_cart-slot` | `width 100%; max-width 480px` | | |
| label `.form_label` | `display block; mb 8px; 15px/700` | | |
| select `.form_input` | `display block; width 100%; height 54px; padding 0 18px; mb 18px; 2px cocoa border; radius 16px; bg white; 17px/500`; focus border sprinkle | | |
| qty `.atc_qty` | `96×54; padding 0 8px 0 16px; mb 20px; 2px border; radius 16px; bg white; 17px/600` | | 16px font |
| button `.atc_button` | `height 60px; padding 0 28px; radius 999px; 2px cocoa border; bg cocoa; cream; 18px/700; box-shadow 0 6px #f2a541` | | |
| `.pdp_details` | `flex col; width 100%; max-width 480px; mt 8px; border-top 2px cocoa` | | |
| `.pdp_detail` | `grid 130px 1fr; column-gap 20px; padding 16px 0; border-bottom 2px cocoa` (last: no border) | | `1 col; row-gap 4px` |
| `.pdp_detail-label` | 13px/700, uppercase, tracking .14em | | |
| `.pdp_detail-text` | 16px/500, lh 1.5 (+10px p margin) | | |

### 12.1 Route — `src/app/product/[slug]/page.tsx`

```tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { products, type ProductSlug } from '@/lib/data';
import { ProductDetail } from '@/components/product/ProductDetail';

export function generateStaticParams() {
  return Object.keys(products).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = products[slug as ProductSlug];
  if (!p) return {};
  return {
    title: `${p.name} — Dunkly`,
    description: p.description,
    openGraph: { title: `${p.name} — Dunkly`, description: p.description, images: ['/og/dunkly-og.jpg'] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products[slug as ProductSlug];
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
```

### 12.2 `src/components/product/ProductDetail.tsx`

```tsx
'use client'; // the add-to-cart form uses onSubmit
import Image from 'next/image';
import Link from 'next/link';
import { productShared as s, type products } from '@/lib/data';
import { cn } from '@/lib/cn';

type Product = (typeof products)[keyof typeof products];

export function ProductDetail({ product: p }: { product: Product }) {
  const details = [
    { label: 'ingredients', text: p.ingredients },
    { label: 'allergens', text: s.allergens },
    { label: 'delivery', text: s.delivery },
  ];

  return (
    <section className="relative bg-cream px-(--page-pad) pb-[130px] pt-[150px] text-cocoa max-lg:pt-[130px] max-sm:pb-[100px] max-sm:pt-28">
      <div className="mx-auto w-full max-w-main">
        <div className="grid grid-cols-2 items-start gap-x-16 gap-y-10 max-lg:grid-cols-1">
          {/* media */}
          <div
            data-anim="pdp-media"
            style={{ backgroundColor: p.mediaBg }}
            className="sticky top-[120px] flex aspect-square items-center justify-center rounded-card border-[2.5px] border-cocoa p-10 shadow-cocoa-8 max-lg:relative max-lg:top-0 max-lg:max-w-[520px] max-sm:p-6"
          >
            <Image
              data-anim="pdp-img"
              src={p.image}
              alt={p.name}
              width={800}
              height={800}
              priority
              className="h-auto w-full max-w-[440px]"
            />
            {p.badge && (
              <div className="absolute -right-3.5 -top-[18px] rounded-full border-2 border-cocoa bg-sprinkle px-[18px] py-2.5 text-[15px] font-extrabold [transform:rotate(8deg)]">
                {p.badge}
              </div>
            )}
          </div>

          {/* info */}
          <div data-anim="pdp-info" className="flex flex-col items-start gap-y-5">
            <Link href="/shop" className="text-[15px] font-bold text-cocoa underline decoration-2 underline-offset-[5px]">
              {s.back}
            </Link>
            <h1 data-anim="pdp-title" className="font-display text-pdp font-normal uppercase leading-[.92]">
              {p.name}
            </h1>
            <div className="rounded-full bg-cocoa px-[18px] py-2 text-[20px] font-bold leading-[1.2] text-cream">{p.price}</div>
            <p className="max-w-[480px] text-lead font-medium leading-[1.5]">{p.description}</p>

            {/* add-to-cart (UI only) */}
            <div className="w-full max-w-[480px]">
              <form className="flex flex-col items-stretch" onSubmit={(e) => e.preventDefault()}>
                <div role="group">
                  <label htmlFor="mix" className="mb-2 block text-[15px] font-bold text-cocoa">{s.mixLabel}</label>
                  <select
                    id="mix"
                    defaultValue=""
                    className="mb-[18px] block h-[54px] w-full rounded-2xl border-2 border-cocoa bg-white px-[18px] text-[17px] font-medium text-cocoa outline-none focus:border-sprinkle"
                  >
                    <option value="">{s.mixPlaceholder}</option>
                    {s.mixOptions.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <label htmlFor="qty" className="mb-2 block text-[15px] font-bold text-cocoa">{s.qtyLabel}</label>
                <input
                  id="qty"
                  type="number"
                  min={1}
                  defaultValue={1}
                  className="mb-5 block h-[54px] w-24 rounded-2xl border-2 border-cocoa bg-white pl-4 pr-2 text-[17px] font-semibold text-cocoa max-sm:text-[16px]"
                />
                <button
                  type="submit"
                  className="h-[60px] rounded-full border-2 border-cocoa bg-cocoa px-7 text-center text-[18px] font-bold text-cream shadow-caramel-6"
                >
                  {s.addToCart}
                </button>
              </form>
            </div>

            <div className="mt-2 flex w-full max-w-[480px] flex-col border-t-2 border-cocoa">
              {details.map((d, i) => (
                <div
                  key={d.label}
                  className={cn(
                    'grid grid-cols-[130px_1fr] gap-x-5 border-b-2 border-cocoa py-4 max-sm:grid-cols-1 max-sm:gap-y-1',
                    i === details.length - 1 && 'border-b-0',
                  )}
                >
                  <div className="text-[13px] font-bold uppercase tracking-[.14em]">{d.label}</div>
                  <p className="text-[16px] font-medium leading-[1.5]">{d.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

> Optional refactor: move the `<form>` into its own `AddToCartForm.tsx` client component and drop `'use client'` from `ProductDetail` so the rest of the page stays a server component.

---

## 13. Animation system

### 13.1 Master spec (exact values from the Webflow IX3 config)

Legend: **from** = GSAP `from()` values (the element animates *from* these to its natural CSS state). All scroll reveals use `toggleActions: "play none none none"` (play once on enter, never reverse). `back(n)` = GSAP `back.out(n)`.

**A. Scroll reveals — desktop ≥992px only, skipped for `prefers-reduced-motion`**

| # | Trigger element | Start | Targets | From | Duration | Ease | Stagger / position |
|---|---|---|---|---|---|---|---|
| 1 | each `.heading_section`, `.heading_page` | `top 88%` | SplitText **chars** | `opacity 0, rotation -8, y 110` | 0.9 | back(1.4) | stagger 0.03 |
| 2 | each `.page_hero-lead`, `.section_lead` | `top 92%` | itself | `opacity 0, y 30` | 0.8 | **power4.out** | delay 0.3 |
| 3 | `.steps_grid` | `top 82%` | `.step_card` | `opacity 0, scale 0.85, y 60` | 0.9 | back(1.4) | stagger 0.12 |
| 4 | `.box_grid` | `top 82%` | card 1 / 2 / 3 | `opacity 0, y 90` + rotation **‑4 / 0 / +4** | 1.0 | back(1.4) | positions 0 / 0.12 / 0.24 |
| 5 | `.lineup_grid` | `top 85%` | `.lineup_item` | `opacity 0, scale 0.9, y 50` | 0.8 | back(1.6) | stagger 0.06 |
| 6 | `.footer_top` | `top 85%` | `.footer_club` → `.footer_cols` | `opacity 0, y 50` | 1.0 | back(1.2) | positions 0 / 0.15 |
| 7 | `.footer_wordmark` | `top 90%` | SplitText **chars** | `opacity 0, rotation 12, y 260` | 1.1 | back(1.4) | stagger 0.05 |
| 7b | (same timeline) | | `.footer_donut` ×3 | `opacity 0, rotation -120, scale 0` | 1.0 | back(2.5) | position 0.5, stagger 0.12 |

**B. Hover — desktop ≥992px only, skipped for reduced motion**

| Targets | Enter | Leave |
|---|---|---|
| `.box_card`, `.step_card`, `.lineup_item` | `rotation -1.5, y -10` · 0.45s · back(2.5) | `rotation 0, y 0` · 0.5s (GSAP default) · back(1.8) |
| `.footer_donut` | `scale 1.1` · 0.4s · back(3) | `scale 1` · 0.45s · back(2) |
| CSS (all sizes) | `.box_card` shadow `0 8px → 0 18px` (.35s bounce) · `.lineup_img` `rotate(120deg)` (.6s bounce) · `.nav_link`/`.footer_link` underline | |

**C. Load — all breakpoints**

| Target | From | Duration | Ease | Notes |
|---|---|---|---|---|
| `.nav_bar` | `opacity 0, y -40` | 0.9 | back(1.4) | delay 0.1; then **clear the transform** (original custom code: the leftover transform traps the fixed cart drawer). Reduced motion → jump to end |
| PDP `.pdp_media` | `opacity 0, rotation -20, scale 0.6` | 1.0 | back(1.6) | position 0 |
| PDP `.pdp_img` | `opacity 0, rotation -40, scale 0.8, yPercent 25` | 1.1 | back(1.4) | position 0.15 |
| PDP `.pdp_info` | `opacity 0, x 60` | 1.0 | back(1.2) | position 0.2 |
| PDP `.pdp_title` SplitText chars | `opacity 0, rotation -8, y 80` | 0.9 | back(1.4) | position 0.3, stagger 0.035 |

**D. Infinite loops — all breakpoints, off for reduced motion**

| Target | To | Duration | Ease | Repeat |
|---|---|---|---|---|
| `.box_sticker` | `rotation -6` (from CSS 8°) | 1.4 | sine.inOut | `-1`, yoyo |
| `.pdp_img` | `y -18` | 3.4 | sine.inOut | `-1`, yoyo |

**E. UI toggles**

| Target | Animation |
|---|---|
| Mobile menu | `display:block` then `from {y:-16, opacity:0}` 0.4s `power3.out`; second click reverses |
| Cart overlay / drawer | overlay `opacity 0→1` 0.3s; drawer `xPercent 100→0` 0.3s `power1.out` (= `cubic-bezier(.25,.46,.45,.94)`) |
| Lenis | `lerp 0.1`, `wheelMultiplier 0.9`, only for `(hover:hover) and (pointer:fine)`, off for reduced motion, `stop()` while cart is open |

### 13.2 `src/components/animation/SiteAnimations.tsx`

One client component in the root layout runs every animation for the current route, re‑running on navigation (Webflow reloads the page on every navigation, so everything replays — this mimics it).

```tsx
'use client';
import { usePathname } from 'next/navigation';
import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/lib/gsap';

const back = (p: number) => `back.out(${p})`;
const once = { toggleActions: 'play none none none' } as const;
const $$ = (sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<HTMLElement>(sel));
const split = (el: Element) => SplitText.create(el, { type: 'words,chars', tag: 'span' });

export function SiteAnimations() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      /* ---------- C + D: load & loops (all breakpoints) ---------- */
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // nav drop-in
        gsap.from('[data-anim="nav-bar"]', {
          opacity: 0, y: -40, duration: 0.9, delay: 0.1, ease: back(1.4), clearProps: 'transform',
        });

        // loops
        gsap.to('[data-anim="sticker"]', { rotation: -6, duration: 1.4, ease: 'sine.inOut', repeat: -1, yoyo: true });
        gsap.to('[data-anim="pdp-img"]', { y: -18, duration: 3.4, ease: 'sine.inOut', repeat: -1, yoyo: true });

        // product intro
        const media = document.querySelector('[data-anim="pdp-media"]');
        if (media) {
          const tl = gsap.timeline();
          tl.from(media, { opacity: 0, rotation: -20, scale: 0.6, duration: 1, ease: back(1.6) }, 0)
            .from('[data-anim="pdp-img"]', { opacity: 0, rotation: -40, scale: 0.8, yPercent: 25, duration: 1.1, ease: back(1.4) }, 0.15)
            .from('[data-anim="pdp-info"]', { opacity: 0, x: 60, duration: 1, ease: back(1.2) }, 0.2);
          const title = document.querySelector('[data-anim="pdp-title"]');
          if (title) {
            tl.from(split(title).chars, { opacity: 0, rotation: -8, y: 80, duration: 0.9, stagger: 0.035, ease: back(1.4) }, 0.3);
          }
        }
      });

      /* ---------- A + B: scroll reveals & hover (desktop only) ---------- */
      mm.add('(min-width: 992px) and (prefers-reduced-motion: no-preference)', () => {
        // 1. split headings
        $$('[data-split="heading"]').forEach((el) => {
          gsap.from(split(el).chars, {
            opacity: 0, rotation: -8, y: 110, duration: 0.9, stagger: 0.03, ease: back(1.4),
            scrollTrigger: { trigger: el, start: 'top 88%', ...once },
          });
        });

        // 2. leads
        $$('[data-anim="lead"]').forEach((el) => {
          gsap.from(el, {
            opacity: 0, y: 30, duration: 0.8, delay: 0.3, ease: 'power4.out',
            scrollTrigger: { trigger: el, start: 'top 92%', ...once },
          });
        });

        // 3. step cards
        $$('[data-anim="steps-grid"]').forEach((grid) => {
          gsap.from($$('[data-anim="step-card"]', grid), {
            opacity: 0, scale: 0.85, y: 60, duration: 0.9, stagger: 0.12, ease: back(1.4),
            scrollTrigger: { trigger: grid, start: 'top 82%', ...once },
          });
        });

        // 4. box cards (individual rotations)
        $$('[data-anim="box-grid"]').forEach((grid) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: grid, start: 'top 82%', ...once } });
          const rot = [-4, 0, 4];
          $$('[data-anim="box-card"]', grid)
            .slice(0, 3)
            .forEach((card, i) => tl.from(card, { opacity: 0, y: 90, rotation: rot[i], duration: 1, ease: back(1.4) }, i * 0.12));
        });

        // 5. lineup
        $$('[data-anim="lineup-grid"]').forEach((grid) => {
          gsap.from($$('[data-anim="lineup-item"]', grid), {
            opacity: 0, scale: 0.9, y: 50, duration: 0.8, stagger: 0.06, ease: back(1.6),
            scrollTrigger: { trigger: grid, start: 'top 85%', ...once },
          });
        });

        // 6. footer top
        const ft = document.querySelector('[data-anim="footer-top"]');
        if (ft) {
          gsap
            .timeline({ scrollTrigger: { trigger: ft, start: 'top 85%', ...once } })
            .from('[data-anim="footer-club"]', { opacity: 0, y: 50, duration: 1, ease: back(1.2) }, 0)
            .from('[data-anim="footer-cols"]', { opacity: 0, y: 50, duration: 1, ease: back(1.2) }, 0.15);
        }

        // 7. footer wordmark + donuts
        const wm = document.querySelector('[data-split="wordmark"]');
        if (wm) {
          gsap
            .timeline({ scrollTrigger: { trigger: wm, start: 'top 90%', ...once } })
            .from(split(wm).chars, { opacity: 0, rotation: 12, y: 260, duration: 1.1, stagger: 0.05, ease: back(1.4) }, 0)
            .from('[data-anim="footer-donut"]', { opacity: 0, rotation: -120, scale: 0, duration: 1, stagger: 0.12, ease: back(2.5) }, 0.5);
        }

        // B. hover
        const lifts = $$('[data-hover="lift"]');
        const grows = $$('[data-hover="grow"]');
        const bind = (el: HTMLElement, enter: () => void, leave: () => void) => {
          el.addEventListener('mouseenter', enter);
          el.addEventListener('mouseleave', leave);
          return () => {
            el.removeEventListener('mouseenter', enter);
            el.removeEventListener('mouseleave', leave);
          };
        };
        const unbind = [
          ...lifts.map((el) =>
            bind(
              el,
              () => gsap.to(el, { rotation: -1.5, y: -10, duration: 0.45, ease: back(2.5), overwrite: 'auto' }),
              () => gsap.to(el, { rotation: 0, y: 0, duration: 0.5, ease: back(1.8), overwrite: 'auto' }),
            ),
          ),
          ...grows.map((el) =>
            bind(
              el,
              () => gsap.to(el, { scale: 1.1, duration: 0.4, ease: back(3), overwrite: 'auto' }),
              () => gsap.to(el, { scale: 1, duration: 0.45, ease: back(2), overwrite: 'auto' }),
            ),
          ),
        ];

        return () => {
          unbind.forEach((off) => off());
          gsap.killTweensOf([...lifts, ...grows]);
        };
      });

      // reveal anything hidden by the anti-flicker CSS
      document.documentElement.classList.add('anim-ready');
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
```

Why this matches the original:

- `gsap.matchMedia()` reproduces IX3's `conditionalPlayback` (breakpoints `medium/small/tiny` = "don't animate", reduced motion = "don't animate" / "skip to end"). Resizing across 992px reverts or re‑creates the scroll set automatically.
- `SplitText` with `words,chars` and `<span>` tags produces the same `word > char` inline‑block structure (`gsap_split_word` / `gsap_split_letter`) and adds `aria-label` automatically, like the original.
- The anti‑flicker CSS + `.anim-ready` copies Webflow's `html.w-mod-js:not(.w-mod-ix3) … {visibility:hidden}` rule.
- `useGSAP` runs in a layout effect, so `from()` states are applied before the first paint.

---

## 14. Responsive matrix

Test at **1440, 1280, 992, 991, 768, 767, 480, 479, 375**.

| Component | ≥992 (desktop) | 768–991 (tablet) | 480–767 (mobile L) | <480 (mobile) |
|---|---|---|---|---|
| Nav | 3‑column grid, links both sides, cart right; 72px tall | logo left, cart + caramel burger right (gap 10px), logo 36px | same | 64px tall, logo 32px, burger 44px, padding 16/8 |
| Mobile menu | never visible | toggled by burger | same | links 28px |
| Body / lead text | 17 / 20px | 17 / 19px | 16 / 18px | 16 / 18px |
| Card radius / small radius | 32 / 22px | 28 / 22px | 24 / 18px | 24 / 18px |
| Hero padding (top/bottom) | 160 / 150 | 140 / 130 | 140 / 130 | 120 / 110 |
| Steps grid | 3 cols | 1 col | 1 col | 1 col |
| Section head margin‑bottom | 64px | 48px | 48px | 48px |
| Box grid | 3 cols, gap 24 | 2 cols | 1 col, row gap 32 | 1 col |
| Box visual / donut | 240px / 190px | 240 / 190 | 210 / 170 | 210 / 170, donuts at 4% edges, sticker `right:8px`, info padding‑x 20 |
| Lineup grid | 4 cols | 3 cols | 2 cols | 2 cols, names 17px |
| Footer top | 2 cols (1.1fr/1fr) | 1 col | 1 col | 1 col |
| Footer form | pill row | pill row | pill row | stacked, radius 18, full‑width button |
| Footer cols | 3 | 3 | 3 | 2 |
| Footer brand margin‑top | 96px | 72px | 72px | 72px (donut 2 hidden) |
| Footer padding‑top | 110px | 110px | 96px | 96px |
| Footer bottom | row, wrap | row, wrap | column, left aligned | column |
| PDP grid | 2 cols, sticky media (top 120) | 1 col, media max‑w 520, not sticky | same | media padding 24, details 1 col |
| PDP section padding | 150 / 130 | 130 / 130 | 130 / 130 | 112 / 100 |
| Scroll reveals & hover lifts | **on** | off | off | off |
| Nav drop‑in, sticker wobble, PDP intro/float, menu, cart | on | on | on | on |
| Lenis smooth scroll | on (mouse/trackpad) | off on touch | off | off |

---

## 15. Quirks of the original to keep

These look like details, but each one changes pixels:

1. **Every `<p>` has `margin-bottom: 10px` and `color: #3b1e12`** (Webflow defaults). That margin adds space under every lead, note and step text.
2. Because of (1), the **party box note "save $26 · serves 12" is cocoa on cocoa, so it's invisible** on the original. For a true pixel clone keep it; to fix it, add `text-cream` to the note when `variant === 'cocoa'`.
3. On the cocoa card, the CTA pill's cocoa border is invisible against the cocoa background (expected).
4. The **cart icon is 4px left of centre** (Webflow's `margin-right: 8px` on the icon).
5. The cart close "X" is **`#333`**, not cocoa.
6. Heading copy is **lower‑case in the markup**, upper‑cased with CSS (`uppercase`). Keep it that way so SplitText/ARIA read naturally.
7. Box donuts, sticker and footer donuts have **static CSS rotations** (‑14°, 10°, 8°, ‑18°, 12°, 24°) that animations start from or return to.
8. The nav bar's transform is **cleared after the drop‑in** so the fixed cart drawer isn't trapped inside it. The clone also renders the drawer outside `<header>`.
9. Footer input placeholder is **`#999`** (Webflow `.w-input` default).
10. All scroll reveals and hover lifts are **desktop‑only**. Don't "improve" this by enabling them on mobile if you want a 1:1 clone.
11. `.page_main` uses `overflow-x: clip` (not `hidden`) so the sticky product media still works.
12. Shadows are hard offset shadows (no blur): `0 5px` nav/menu, `0 8px` cards, `0 6px` caramel under dark buttons, hover `0 18px`.

---

## 16. Pixel‑perfect QA

### 16.1 Visual diff script — `scripts/compare.mjs`

Takes full‑page screenshots of the original and your clone at every breakpoint with reduced motion on (so both render the final, un‑animated state), then writes a red‑pixel diff image.

```js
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
```

Targets: **page heights equal (±2px)** and **< 0.5 % differing pixels** at every width. Remaining differences usually come from image resampling (next/image vs Webflow) and font anti‑aliasing.

### 16.2 Animation check (manual, desktop ≥992px)

- [ ] Hard refresh `/build-a-box`: nav drops from ‑40px with a slight overshoot; H1 letters rise one by one with a ‑8° tilt; lead fades up 0.3s later; 3 step cards pop in (scale .85 → 1).
- [ ] Scroll: "PICK A SIZE" letters rise when its top passes 88% of the viewport; box cards come in left (‑4°), middle, right (+4°) 0.12s apart.
- [ ] "most loved ♥" sticker wobbles between 8° and ‑6° forever.
- [ ] Line‑up tiles pop in quickly (0.06s stagger); hovering a tile lifts it 10px with a ‑1.5° tilt; hovering a donut spins it 120°.
- [ ] Footer: club + columns rise; the giant "dunkly" letters fly up from 260px with a 12° tilt; 3 donuts spin in from ‑120° and scale 0; hovering a donut grows it to 1.1.
- [ ] Resize below 992px: everything is static except nav drop‑in, sticker, menu and cart.
- [ ] macOS "Reduce motion" on: no animations, no Lenis, everything visible.
- [ ] Product page: media spins in from ‑20°/0.6 scale, donut swings in from ‑40°, info slides from the right, title letters rise; donut then floats up/down 18px every 3.4s.
- [ ] Cart: overlay fades, drawer slides in from the right in 0.3s, page scroll is locked, Esc / overlay / X closes it.
- [ ] Mobile menu: drops 16px and fades in 0.4s; tapping the burger again reverses it.

---

## 17. Build order & acceptance checklist

1. [ ] Scaffold project (§3) and run `npm run assets` (§5) — check the 8 donuts, OG image, icon and 6 fonts exist.
2. [ ] Paste `globals.css` (§6) and `fonts.ts` (§7); confirm Bagel Fat One and Outfit render.
3. [ ] Add `data.ts` (§8), `cn.ts`, `gsap.ts`, providers and `layout.tsx` (§9).
4. [ ] Build shared UI: PillLabel, ScallopEdge, Icons, Nav, MobileMenu, CartButton, CartDrawer, Footer (§10).
5. [ ] Build `/build-a-box` (§11) and compare to the original at 1440 and 375 **with animations off** (add `anim-ready` to `<html>` manually).
6. [ ] Build `/product/[slug]` (§12) for all 3 slugs.
7. [ ] Add `SiteAnimations` (§13) and walk through the animation checklist (§16.2).
8. [ ] Run `scripts/compare.mjs` (§16.1) and fix anything above 0.5 % diff.
9. [ ] `npm run build` — all 4 pages prerender as static HTML; no hydration warnings besides the ones suppressed on `<html>`.
10. [ ] Lighthouse: images lazy‑loaded except the PDP hero (`priority`), fonts preloaded by `next/font`.

**Definition of done:** identical layout and copy at all breakpoints, identical animation timing/easing on desktop, identical static behaviour on tablet/mobile, all assets served locally from `/public` and `src/fonts`.

