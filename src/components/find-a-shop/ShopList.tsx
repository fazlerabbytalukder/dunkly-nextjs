import { shops, shopsHead, shopHelp } from '@/lib/content/find-a-shop';
import { SectionWrap, SectionHead } from '@/components/shared/Section';
import { HelpBand } from '@/components/shared/HelpBand';
import { cn } from '@/lib/cn';

const cardBg = { pink: 'bg-pink', caramel: 'bg-caramel', white: 'bg-white' } as const;

/** section_wrap.is-cream > .section_head + .shop_grid (.shop_card) + .help_band */
export function ShopList() {
  return (
    <SectionWrap variant="cream">
      <SectionHead pill={shopsHead.pill} pillVariant="pink" title={shopsHead.title} lead={shopsHead.lead} />
      <div data-ix="shop_grid" className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
        {shops.map((s) => (
          <div
            key={s.name}
            data-ix="shop_card"
            data-hover="lift"
            className={cn(
              'flex flex-col items-start gap-y-3.5 rounded-card border-[2.5px] border-cocoa px-[30px] py-8 shadow-cocoa-8',
              cardBg[s.variant],
            )}
          >
            <div className="rounded-full border-2 border-cocoa bg-cream px-3.5 py-1.5 text-[14px] font-bold">{s.tag}</div>
            <h3 className="font-display text-card font-normal leading-none">{s.name}</h3>
            <p className="text-[17px] font-semibold">{s.address}</p>
            <div className="mt-1 flex w-full flex-col border-t-2 border-cocoa">
              {s.hours.map(([days, time]) => (
                <div key={days} className="flex justify-between border-b-2 border-cocoa py-3 text-[16px] font-semibold">
                  <span>{days}</span>
                  <span>{time}</span>
                </div>
              ))}
            </div>
            <a
              href={s.link.href}
              className="mt-2 text-[17px] font-bold text-cocoa underline decoration-2 underline-offset-[5px] hover:decoration-wavy"
            >
              {s.link.label}
            </a>
          </div>
        ))}
      </div>
      <HelpBand title={shopHelp.title} sub={shopHelp.sub} cta={shopHelp.cta} />
    </SectionWrap>
  );
}
