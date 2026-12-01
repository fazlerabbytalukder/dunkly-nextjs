import Image from 'next/image';
import Link from 'next/link';
import type { boxes } from '@/lib/data';
import { cn } from '@/lib/cn';

type Box = (typeof boxes)[number];

const cardVariant = {
  cream: 'bg-cream shadow-cocoa-8 hover:shadow-cocoa-18',
  pink: 'bg-pink shadow-cocoa-8 hover:shadow-cocoa-18',
  caramel: 'bg-caramel shadow-cocoa-8 hover:shadow-cocoa-18',
  cocoa: 'bg-cocoa text-cream shadow-caramel-8 hover:shadow-caramel-18',
} as const;

const imgProps = { width: 800, height: 800, sizes: '(max-width: 800px) 100vw, 800px' };

export type BoxCardVariant = keyof typeof cardVariant;

/** .box_card — `variant` overrides the box's own colour, `ctaLabel` the CTA text (home uses "add box"). */
export function BoxCard({
  box,
  variant,
  ctaLabel = 'choose box',
}: {
  box: Box;
  variant?: BoxCardVariant;
  ctaLabel?: string;
}) {
  return (
    <Link
      href={`/product/${box.slug}`}
      data-anim="box-card"
      data-hover="lift"
      className={cn(
        'relative flex flex-col overflow-visible rounded-card border-[2.5px] border-cocoa text-cocoa no-underline transition-shadow duration-350 ease-bounce',
        cardVariant[variant ?? box.variant],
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
          <span>{ctaLabel}</span>
          <span className="flex size-9 items-center justify-center rounded-full bg-cocoa text-[22px] font-bold leading-none text-cream">
            +
          </span>
        </div>
      </div>
    </Link>
  );
}
