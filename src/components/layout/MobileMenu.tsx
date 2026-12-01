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
