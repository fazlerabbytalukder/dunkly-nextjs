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
