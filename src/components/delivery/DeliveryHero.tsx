import { deliveryHero } from '@/lib/content/delivery';
import { PageHeroCenter } from '@/components/shared/Section';
import { cn } from '@/lib/cn';

const stepBg = { pink: 'bg-pink', caramel: 'bg-caramel', white: 'bg-white' } as const;

/** section.page_hero-center.is-cream with the .steps_grid */
export function DeliveryHero() {
  return (
    <PageHeroCenter pill={deliveryHero.pill} pillVariant="pink" title={deliveryHero.title} lead={deliveryHero.lead}>
      <div
        data-anim="steps-grid"
        className="mt-10 grid w-full max-w-main grid-cols-3 gap-5 text-left max-lg:grid-cols-1"
      >
        {deliveryHero.steps.map((s) => (
          <div
            key={s.n}
            data-anim="step-card"
            data-hover="lift"
            className={cn(
              'flex flex-col items-start gap-y-3 rounded-card border-[2.5px] border-cocoa px-7 pb-[30px] pt-7 shadow-cocoa-8',
              stepBg[s.variant],
            )}
          >
            <div className="mb-1 flex size-14 items-center justify-center rounded-full bg-cocoa font-display text-[26px] leading-none text-cream">
              {s.n}
            </div>
            <h2 className="font-display text-item font-normal leading-[1.05]">{s.title}</h2>
            <p className="text-[17px] font-medium leading-[1.5]">{s.text}</p>
          </div>
        ))}
      </div>
    </PageHeroCenter>
  );
}
