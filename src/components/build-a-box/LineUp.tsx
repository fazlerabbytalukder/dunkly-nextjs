import Image from 'next/image';
import { lineup } from '@/lib/data';
import { PillLabel } from '@/components/ui/PillLabel';
import { ScallopEdge } from '@/components/ui/ScallopEdge';

export function LineUp() {
  return (
    <section className="relative z-[2] bg-cream px-(--page-pad) pb-(--section-bottom) pt-(--section-top) text-cocoa">
      <ScallopEdge variant="cream" />
      <div className="mx-auto w-full max-w-main">
        <div className="mx-auto mb-16 flex max-w-[760px] flex-col items-center gap-y-5 text-center max-lg:mb-12">
          <PillLabel variant="caramel">{lineup.pill}</PillLabel>
          <h2 data-split="heading" className="font-display text-section font-normal uppercase leading-[.92]">
            {lineup.title}
          </h2>
          <p data-anim="lead" className="max-w-[520px] text-lead font-medium leading-[1.45]">
            {lineup.lead}
          </p>
        </div>

        <div data-anim="lineup-grid" className="grid grid-cols-4 gap-5 max-lg:grid-cols-3 max-md:grid-cols-2">
          {lineup.items.map((f) => (
            <div
              key={f.name}
              data-anim="lineup-item"
              data-hover="lift"
              className="flex flex-col items-center gap-y-3 rounded-small border-2 border-cocoa bg-white px-4 pb-[22px] pt-5 text-center"
            >
              <Image
                src={f.src}
                alt={f.alt}
                width={800}
                height={800}
                sizes="(max-width: 800px) 100vw, 800px"
                className="h-auto w-full max-w-40 transition-transform duration-600 ease-bounce hover:rotate-[120deg]"
              />
              <div className="font-display text-[20px] leading-[1.1] max-sm:text-[17px]">{f.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
