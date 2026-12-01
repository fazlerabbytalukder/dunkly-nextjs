import { hero, steps } from '@/lib/data';
import { PillLabel } from '@/components/ui/PillLabel';
import { cn } from '@/lib/cn';

const stepBg = { pink: 'bg-pink', caramel: 'bg-caramel', white: 'bg-white' } as const;

export function BuildHero() {
  return (
    <section className="relative flex flex-col items-center gap-y-[22px] bg-cream px-(--page-pad) pb-[150px] pt-40 text-center text-cocoa max-lg:pb-[130px] max-lg:pt-[140px] max-sm:pb-[110px] max-sm:pt-[120px]">
      <PillLabel variant="pink">{hero.pill}</PillLabel>

      <h1 data-split="heading" className="font-display text-page font-normal uppercase leading-[.9]">
        {hero.title}
      </h1>

      <p data-anim="lead" className="mx-auto max-w-[480px] text-lead font-medium leading-[1.45]">
        {hero.lead}
      </p>

      <div
        data-anim="steps-grid"
        className="mt-10 grid w-full max-w-main grid-cols-3 gap-5 text-left max-lg:grid-cols-1"
      >
        {steps.map((s) => (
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
    </section>
  );
}
