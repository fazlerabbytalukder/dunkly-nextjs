import { boxes, pickASize } from '@/lib/data';
import { PillLabel } from '@/components/ui/PillLabel';
import { ScallopEdge } from '@/components/ui/ScallopEdge';
import { BoxCard } from './BoxCard';

export function PickASize() {
  return (
    <section className="relative z-[2] bg-pink px-(--page-pad) pb-(--section-bottom) pt-(--section-top) text-cocoa">
      <ScallopEdge variant="pink" />
      <div className="mx-auto w-full max-w-main">
        <div className="mx-auto mb-16 flex max-w-[760px] flex-col items-center gap-y-5 text-center max-lg:mb-12">
          <PillLabel variant="cream">{pickASize.pill}</PillLabel>
          <h2 data-split="heading" className="font-display text-section font-normal uppercase leading-[.92]">
            {pickASize.title}
          </h2>
        </div>

        <div data-anim="box-grid" className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-y-8">
          {boxes.map((b) => (
            <BoxCard key={b.slug} box={b} />
          ))}
        </div>
      </div>
    </section>
  );
}
