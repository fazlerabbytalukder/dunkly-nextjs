import Image from 'next/image';
import Link from 'next/link';
import { homeHero } from '@/lib/content/home';
import { ButtonLink } from '@/components/shared/Button';
import { cn } from '@/lib/cn';

/** .sprinkle.is-1 … is-6 (static rotations live in `transform` because GSAP animates them) */
const sprinkles = [
  { ix: 'sprinkle sprinkle-a', cls: 'top-[8%] -left-[10%] bg-sprinkle [transform:rotate(-24deg)]' },
  { ix: 'sprinkle sprinkle-b', cls: 'top-[40%] -left-[18%] bg-cream [transform:rotate(38deg)] max-sm:-left-[4%]' },
  { ix: 'sprinkle sprinkle-a', cls: 'bottom-[12%] -left-[6%] bg-caramel [transform:rotate(-60deg)]' },
  { ix: 'sprinkle sprinkle-b', cls: 'top-[56%] -right-[16%] bg-sprinkle [transform:rotate(18deg)] max-sm:-right-[4%]' },
  { ix: 'sprinkle sprinkle-a', cls: 'bottom-[4%] -right-[2%] bg-cream [transform:rotate(-32deg)]' },
  { ix: 'sprinkle sprinkle-b', cls: '-top-[2%] left-[30%] bg-caramel [transform:rotate(70deg)]' },
];

function TickerRun() {
  return homeHero.ticker.map((item, i) => (
    <TickerPair key={i} item={item} />
  ));
}

function TickerPair({ item }: { item: string }) {
  return (
    <>
      <div className="whitespace-nowrap font-display text-[34px] leading-none text-cream max-md:text-[26px]">{item}</div>
      <div className="text-[26px] leading-none text-caramel">✦</div>
    </>
  );
}

/** section.hero_section — sticky pink hero the flavour panels slide over */
export function HomeHero() {
  const h = homeHero;
  return (
    <section className="sticky top-0 z-0 min-h-screen overflow-hidden bg-pink px-(--page-pad) pb-[150px] pt-[136px] max-lg:relative max-lg:min-h-auto max-lg:pb-40 max-lg:pt-32 max-sm:pb-[130px] max-sm:pt-28">
      <div className="relative z-[2] mx-auto flex max-w-nav flex-col items-center">
        {/* .pill_label.is-cream */}
        <div
          data-ix="hero_pill"
          className="inline-flex items-center rounded-full border-2 border-cocoa bg-cream px-4 py-2 text-[15px] font-bold leading-[1.2] tracking-[.04em] text-cocoa"
        >
          {h.pill}
        </div>
        <h1
          data-ix="heading_hero"
          className="mt-5 text-center font-display text-hero [&_span]:inline-block font-normal uppercase leading-[.88] tracking-[-.01em] text-cocoa"
        >
          {h.title}
        </h1>

        <div className="relative -mt-[9vw] w-full max-w-[620px] max-lg:-mt-[60px] max-lg:max-w-[520px] max-sm:-mt-7">
          <Image
            data-ix="hero_donut"
            src={h.donut.src}
            alt={h.donut.alt}
            width={800}
            height={800}
            priority
            sizes="(max-width: 991px) 520px, 620px"
            className="block h-auto w-full"
          />
          <Link
            href={h.seal.href}
            data-ix="hero_seal"
            data-hover="grow"
            className="absolute -right-[4%] top-[10%] z-[3] flex size-[150px] flex-col items-center justify-center rounded-full border-[2.5px] border-cocoa bg-caramel text-center text-cocoa no-underline shadow-[0_6px_0_0_#3b1e12] [transform:rotate(12deg)] max-lg:right-0 max-lg:size-[124px] max-sm:top-0 max-sm:size-[104px]"
          >
            <span className="text-[13px] font-extrabold uppercase tracking-[.14em] max-sm:text-[11px]">{h.seal.small}</span>
            <span className="max-w-[110px] font-display text-[24px] leading-none max-lg:text-[20px] max-sm:max-w-[80px] max-sm:text-[17px]">
              {h.seal.big}
            </span>
          </Link>
          {sprinkles.map((s, i) => (
            <div
              key={i}
              data-ix={s.ix}
              className={cn(
                'absolute h-[10px] w-[34px] rounded-full border-2 border-cocoa max-sm:h-2 max-sm:w-[26px]',
                s.cls,
              )}
            />
          ))}
        </div>

        <div
          data-ix="hero_bottom"
          className="-mt-10 flex w-full items-end justify-between gap-x-10 max-lg:mt-2 max-lg:flex-col max-lg:items-center max-lg:gap-y-6 max-lg:text-center"
        >
          <p className="max-w-[340px] text-lead font-medium leading-[1.4] text-cocoa">{h.intro}</p>
          <ButtonLink href={h.cta.href}>{h.cta.label}</ButtonLink>
        </div>
      </div>

      {/* .ticker_band — track holds the list twice so xPercent:-50 loops seamlessly */}
      <div
        data-ix="ticker_band"
        className="absolute -left-[5%] -right-[5%] bottom-11 z-[1] flex h-[84px] items-center overflow-hidden border-y-2 border-cocoa bg-cocoa [transform:rotate(-4deg)] max-md:bottom-9 max-md:h-16"
      >
        <div data-ix="ticker_track" className="flex shrink-0 items-center gap-x-7 whitespace-nowrap pl-7">
          <TickerRun />
          <TickerRun />
        </div>
      </div>
    </section>
  );
}
