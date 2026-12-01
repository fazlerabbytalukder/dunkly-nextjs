import { notFoundContent as c } from '@/lib/content/not-found';
import { PillLabel } from '@/components/ui/PillLabel';
import { PageHeroLead } from '@/components/shared/Section';
import { ButtonLink } from '@/components/shared/Button';

/** section.notfound_section — pink, centred "4o4" with the spinning caramel o */
export function NotFoundHero() {
  return (
    <section className="flex min-h-[90vh] items-center justify-center bg-pink px-6 pb-[120px] pt-40 max-md:pb-20 max-md:pt-[130px]">
      <div className="flex max-w-[720px] flex-col items-center gap-y-5 text-center">
        <PillLabel variant="cream">{c.pill}</PillLabel>
        <div className="font-display text-[220px] font-extrabold leading-[.9] tracking-[-.04em] text-cocoa max-md:text-[140px]">
          4
          <span data-ix="notfound_o" className="inline-block text-caramel [transform:rotate(-12deg)]">
            o
          </span>
          4
        </div>
        <h1 className="font-display text-card font-normal leading-none">{c.title}</h1>
        <PageHeroLead center>{c.lead}</PageHeroLead>
        <div className="mt-3 flex flex-wrap justify-center gap-4">
          <ButtonLink href={c.primary.href}>{c.primary.label}</ButtonLink>
          <ButtonLink href={c.secondary.href} variant="secondary">
            {c.secondary.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
