import Image from 'next/image';
import Link from 'next/link';
import { flavourAddLabel, flavours } from '@/lib/content/home';
import { PillLabel } from '@/components/ui/PillLabel';
import { ScallopEdge } from '@/components/ui/ScallopEdge';
import { cn } from '@/lib/cn';

const panel = {
  cocoa: { bg: 'bg-cocoa text-cream', scallop: 'cocoa', pill: 'pink', word: 'text-pink' },
  hazel: { bg: 'bg-caramel text-cocoa', scallop: 'caramel', pill: 'cream', word: 'text-cocoa' },
  berry: { bg: 'bg-sprinkle text-cocoa', scallop: 'sprinkle', pill: 'cream', word: 'text-cream' },
} as const;

/** section.flavour_section — three full-height sticky panels that stack over each other */
export function FlavourPanels() {
  return (
    <section className="relative z-[1]">
      {flavours.map((f) => {
        const p = panel[f.panel];
        return (
          <div
            key={f.panel}
            className={cn(
              'sticky top-0 min-h-screen px-(--page-pad) pb-20 pt-[120px] max-lg:relative max-lg:min-h-auto max-lg:pb-24 max-lg:pt-20 max-sm:pb-20 max-sm:pt-16',
              p.bg,
            )}
          >
            <ScallopEdge variant={p.scallop} />
            <div className="mx-auto flex min-h-[calc(100vh-200px)] max-w-nav flex-col justify-between gap-y-6 max-lg:min-h-auto max-lg:gap-y-8">
              <div className="flex items-center justify-between">
                <PillLabel variant={p.pill}>{f.pill}</PillLabel>
                <div className="font-display text-[28px] leading-none max-sm:text-[22px]">{f.count}</div>
              </div>

              <div className="relative flex grow items-center justify-center max-lg:py-6">
                <div
                  data-ix="flavour_word"
                  className={cn(
                    'pointer-events-none absolute left-1/2 top-1/2 whitespace-nowrap font-display text-[clamp(120px,24vw,320px)] uppercase leading-[.8] [transform:translate(-50%,-50%)]',
                    p.word,
                  )}
                >
                  {f.word}
                </div>
                <Image
                  data-ix="flavour_donut"
                  src={f.donut.src}
                  alt={f.donut.alt}
                  width={800}
                  height={800}
                  sizes="(max-width: 991px) 440px, 520px"
                  className="relative z-[1] block h-auto w-full max-w-[520px] max-lg:max-w-[440px]"
                />
                <div
                  data-ix="flavour_tag"
                  className="absolute bottom-[4%] left-1/2 z-[2] whitespace-nowrap rounded-full border-2 border-cocoa bg-cream px-5 py-2.5 text-[18px] font-bold leading-[1.2] text-cocoa [transform:translate(-50%)_rotate(-3deg)] max-sm:bottom-0 max-sm:text-[15px]"
                >
                  {f.tag}
                </div>
                <Link
                  href={f.href}
                  data-ix="flavour_add"
                  data-hover="grow"
                  className="absolute right-[4%] top-1/2 z-[2] -mt-[75px] flex size-[150px] flex-col items-center justify-center rounded-full border-[2.5px] border-cocoa bg-cream text-center text-[17px] font-bold leading-[1.2] text-cocoa no-underline shadow-[0_6px_0_0_#3b1e12] hover:shadow-[0_9px_0_0_#3b1e12] max-lg:right-0 max-lg:-mt-[60px] max-lg:size-[120px] max-lg:text-[15px] max-sm:top-auto max-sm:-bottom-6 max-sm:mt-0 max-sm:size-24 max-sm:text-[13px]"
                >
                  <span>{flavourAddLabel}</span>
                  <span className="font-display text-[40px] leading-none max-sm:text-[30px]">+</span>
                </Link>
              </div>

              <div className="flex items-end justify-between gap-x-10 max-lg:flex-col max-lg:items-start max-lg:gap-y-3">
                <p className="max-w-[440px] text-[19px] font-medium leading-[1.45] max-sm:text-[17px]">{f.desc}</p>
                <p className="text-[15px] font-bold tracking-[.04em]">{f.price}</p>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
