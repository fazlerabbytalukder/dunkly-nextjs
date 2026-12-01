import { deliveryFees } from '@/lib/content/delivery';
import { SectionHead, SectionWrap } from '@/components/shared/Section';

/**
 * section_wrap.is-cocoa with .stats_grid.is-three.
 * Local stats markup: the original's .stat_label is a <p> (gets the 10px Webflow margin),
 * the shared StatsGrid renders a <div>.
 */
export function DeliveryFees() {
  return (
    <SectionWrap variant="cocoa">
      <SectionHead pill={deliveryFees.pill} pillVariant="caramel" title={deliveryFees.title} />
      <div data-ix="stats_grid" className="grid grid-cols-3 gap-5 max-lg:grid-cols-1">
        {deliveryFees.stats.map((s) => (
          <div
            key={s.num}
            data-ix="stat_card"
            data-hover="lift"
            className="flex flex-col gap-y-3 rounded-small border-2 border-cream-line bg-cream-tint px-7 py-8"
          >
            <div className="font-display text-[clamp(56px,6vw,84px)] leading-[.9] text-pink">{s.num}</div>
            <p className="text-[17px] font-medium leading-[1.45] text-cream">{s.label}</p>
          </div>
        ))}
      </div>
    </SectionWrap>
  );
}
