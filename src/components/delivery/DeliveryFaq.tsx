import { deliveryFaq } from '@/lib/content/delivery';
import { SectionHead, SectionWrap } from '@/components/shared/Section';
import { HelpBand } from '@/components/shared/HelpBand';

/** section_wrap.is-cream — .faq_list of static .faq_row (question | answer) + .help_band */
export function DeliveryFaq() {
  return (
    <SectionWrap variant="cream">
      <SectionHead pill={deliveryFaq.pill} pillVariant="caramel" title={deliveryFaq.title} />
      <div className="mx-auto flex max-w-[880px] flex-col border-t-2 border-cocoa">
        {deliveryFaq.items.map((f) => (
          <div
            key={f.q}
            className="grid grid-cols-[1fr_1.2fr] gap-x-10 gap-y-2.5 border-b-2 border-cocoa py-7 max-md:grid-cols-1"
          >
            <h3 className="font-display text-item font-normal leading-[1.05]">{f.q}</h3>
            <p className="text-[17px] font-medium leading-[1.5]">{f.a}</p>
          </div>
        ))}
      </div>
      <HelpBand title={deliveryFaq.help.title} sub={deliveryFaq.help.sub} cta={deliveryFaq.help.cta} />
    </SectionWrap>
  );
}
