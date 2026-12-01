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
