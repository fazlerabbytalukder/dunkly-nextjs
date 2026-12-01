'use client';
import { usePathname } from 'next/navigation';
import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/lib/gsap';

const back = (p: number) => `back.out(${p})`;
const once = { toggleActions: 'play none none none' } as const;
const $$ = (sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<HTMLElement>(sel));
const split = (el: Element) => SplitText.create(el, { type: 'words,chars', tag: 'span' });
/** selector for elements tagged data-ix="name" (space-separated list allowed) */
const ix = (name: string) => `[data-ix~="${name}"]`;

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

        // more loops (IX3 t-4c976afa) — keyed by data-ix
        const sine = { ease: 'sine.inOut', repeat: -1, yoyo: true } as const;
        const spin = { ease: 'none', repeat: -1 } as const;
        gsap.to(ix('hero_donut'), { y: -18, duration: 3.2, ...sine });
        gsap.to(ix('sprinkle-a'), { rotation: -12, y: -10, duration: 2.6, ...sine });
        gsap.to(ix('sprinkle-b'), { rotation: 12, y: 10, duration: 3.3, ...sine });
        gsap.to(ix('flavour_donut'), { y: -16, duration: 3, ...sine });
        gsap.to(ix('way_donut'), { rotation: 5, y: -12, duration: 3, ...sine });
        gsap.to(ix('way_seal-ring'), { rotation: 360, duration: 22, ...spin });
        gsap.to(ix('way_thumb'), { rotation: 360, duration: 18, ...spin });
        gsap.to(ix('button_icon'), { x: 4, duration: 0.9, ...sine });
        gsap.to(ix('cta_donut'), { rotation: 8, y: -14, duration: 3.4, ...sine });
        gsap.to(ix('notfound_o'), { rotation: 348, duration: 14, ...spin });

        // home hero load (IX3 t-8dacea33)
        const heroHeading = document.querySelector(ix('heading_hero'));
        if (heroHeading) {
          gsap
            .timeline()
            .from(ix('hero_pill'), { opacity: 0, y: -20, duration: 0.6, ease: 'power4.out' }, 0.1)
            .from(split(heroHeading).chars, { opacity: 0, rotation: 8, y: 120, duration: 0.9, stagger: 0.04, ease: back(1.4) }, 0.25)
            .from(ix('hero_donut'), { opacity: 0, rotation: -35, scale: 0.7, yPercent: 80, duration: 1.4, ease: back(1.3) }, 0.55)
            .from(ix('ticker_band'), { opacity: 0, x: -200, duration: 1.2, ease: 'power4.out' }, 0.7)
            .from(ix('sprinkle'), { opacity: 0, scale: 0, duration: 0.8, stagger: 0.07, ease: back(2.5) }, 1)
            .from(ix('hero_bottom'), { opacity: 0, y: 30, duration: 0.8, ease: 'power4.out' }, 1.1)
            .from(ix('hero_seal'), { opacity: 0, rotation: -120, scale: 0, duration: 1, ease: back(2.5) }, 1.3);
        }
        gsap.to(ix('ticker_track'), { xPercent: -50, duration: 30, ease: 'none', repeat: -1 });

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

        // ---- extra scroll reveals for the other pages (IX3), keyed by data-ix ----
        const groupReveal = (
          trigger: string,
          start: string,
          parts: [child: string, vars: gsap.TweenVars, pos: number][],
        ) => {
          $$(ix(trigger)).forEach((grid) => {
            const tl = gsap.timeline({ scrollTrigger: { trigger: grid, start, ...once } });
            parts.forEach(([child, vars, pos]) => {
              const els = $$(ix(child), grid);
              if (els.length) tl.from(els, vars, pos);
            });
          });
        };
        const eachReveal = (sel: string, start: string, vars: gsap.TweenVars) => {
          $$(sel).forEach((el) => gsap.from(el, { ...vars, scrollTrigger: { trigger: el, start, ...once } }));
        };

        groupReveal('faq_grid', 'top 82%', [
          ['faq_card', { opacity: 0, y: 60, duration: 0.9, stagger: 0.1, ease: back(1.2) }, 0],
        ]);
        groupReveal('way_grid', 'top 80%', [
          ['way_seal', { opacity: 0, rotation: -20, scale: 0.6, duration: 1.1, ease: back(1.6) }, 0],
          ['way_badge', { opacity: 0, rotation: -90, scale: 0, duration: 0.9, ease: back(2.5) }, 0.5],
          ['way_row', { opacity: 0, x: 90, duration: 1, stagger: 0.1, ease: back(1.2) }, 0.1],
        ]);
        groupReveal('stats_grid', 'top 85%', [
          ['stat_card', { opacity: 0, rotation: -20, scale: 0.6, duration: 0.9, stagger: 0.1, ease: back(1.8) }, 0],
        ]);
        groupReveal('shop_grid', 'top 82%', [
          ['shop_card', { opacity: 0, rotation: -4, y: 70, duration: 0.9, stagger: 0.1, ease: back(1.3) }, 0],
        ]);
        groupReveal('contact_grid', 'top 85%', [
          ['contact_card', { opacity: 0, rotation: -3, y: 70, duration: 0.9, ease: back(1.2) }, 0],
          ['contact_method', { opacity: 0, rotation: -4, x: -70, duration: 0.9, stagger: 0.1, ease: back(1.3) }, 0.2],
        ]);
        groupReveal('product_grid', 'top 88%', [
          ['product_item', { opacity: 0, y: 70, duration: 0.9, stagger: 0.07, ease: back(1.3) }, 0],
        ]);
        eachReveal(ix('legal_block'), 'top 85%', { opacity: 0, y: 40, duration: 0.8, ease: back(1.1) });
        eachReveal(`${ix('story_photo-wrap')}, ${ix('split_media')}`, 'top 85%', {
          opacity: 0, rotation: -8, scale: 0.9, y: 60, duration: 1, ease: back(1.3),
        });
        eachReveal(`${ix('cta_card')}, ${ix('help_band')}, ${ix('split_content')}`, 'top 85%', {
          opacity: 0, y: 60, duration: 0.9, ease: back(1.2),
        });

        // home flavour panels — each element is its own trigger
        $$(ix('flavour_word')).forEach((el) =>
          gsap.from(split(el).chars, {
            opacity: 0, rotation: -10, y: 220, duration: 1, stagger: 0.05, ease: back(1.4),
            scrollTrigger: { trigger: el, start: 'top 80%', ...once },
          }),
        );
        $$(ix('flavour_donut')).forEach((el) =>
          gsap.from(el, {
            opacity: 0, rotation: -70, scale: 0.55, yPercent: 60, duration: 1.3, delay: 0.2, ease: back(1.3),
            scrollTrigger: { trigger: el, start: 'top 85%', ...once },
          }),
        );
        $$(ix('flavour_tag')).forEach((el) =>
          gsap.from(el, {
            opacity: 0, rotation: -30, x: -120, duration: 1.1, delay: 0.45, ease: back(1.4),
            scrollTrigger: { trigger: el, start: 'top 85%', ...once },
          }),
        );
        $$(ix('flavour_add')).forEach((el) =>
          gsap.from(el, {
            opacity: 0, rotation: 90, scale: 0, duration: 0.9, delay: 0.6, ease: back(2.5),
            scrollTrigger: { trigger: el, start: 'top 85%', ...once },
          }),
        );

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
