import { cn } from '@/lib/cn';
import { PillLabel } from '@/components/ui/PillLabel';
import { ScallopEdge } from '@/components/ui/ScallopEdge';

type Bg = 'cream' | 'pink' | 'caramel' | 'cocoa';
const bg: Record<Bg, string> = {
  cream: 'bg-cream text-cocoa',
  pink: 'bg-pink text-cocoa',
  caramel: 'bg-caramel text-cocoa',
  cocoa: 'bg-cocoa text-cream',
};

/** section.section_wrap.is-{variant} with its scallop edge + .container_main */
export function SectionWrap({
  variant,
  children,
  className,
  scallop = true,
  container = true,
}: {
  variant: Bg;
  children: React.ReactNode;
  className?: string;
  scallop?: boolean;
  container?: boolean;
}) {
  return (
    <section
      className={cn('relative z-[2] px-(--page-pad) pb-(--section-bottom) pt-(--section-top)', bg[variant], className)}
    >
      {scallop && <ScallopEdge variant={variant} />}
      {container ? <div className="mx-auto w-full max-w-main">{children}</div> : children}
    </section>
  );
}

type PillVariant = 'white' | 'cream' | 'pink' | 'caramel';

/** .section_head — pill, split H2 (.heading_section), optional .section_lead */
export function SectionHead({
  pill,
  pillVariant = 'white',
  title,
  lead,
  className,
}: {
  pill: string;
  pillVariant?: PillVariant;
  title: string;
  lead?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'mx-auto mb-16 flex max-w-[760px] flex-col items-center gap-y-5 text-center max-lg:mb-12',
        className,
      )}
    >
      <PillLabel variant={pillVariant}>{pill}</PillLabel>
      <HeadingSection>{title}</HeadingSection>
      {lead && <SectionLead>{lead}</SectionLead>}
    </div>
  );
}

/** h2.heading_section (split-char scroll reveal on desktop) */
export function HeadingSection({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 data-split="heading" className={cn('font-display text-section font-normal uppercase leading-[.92]', className)}>
      {children}
    </h2>
  );
}

/** p.section_lead (fade-up reveal on desktop) */
export function SectionLead({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p data-anim="lead" className={cn('max-w-[520px] text-lead font-medium leading-[1.45]', className)}>
      {children}
    </p>
  );
}

/** section.page_hero-center — centered page hero (pill, H1 .heading_page, lead) */
export function PageHeroCenter({
  pill,
  pillVariant = 'pink',
  title,
  lead,
  variant = 'cream',
  children,
}: {
  pill: string;
  pillVariant?: PillVariant;
  title: string;
  lead?: React.ReactNode;
  variant?: 'cream' | 'pink';
  children?: React.ReactNode;
}) {
  return (
    <section
      className={cn(
        'relative flex flex-col items-center gap-y-[22px] px-(--page-pad) pb-[150px] pt-40 text-center text-cocoa max-lg:pb-[130px] max-lg:pt-[140px] max-sm:pb-[110px] max-sm:pt-[120px]',
        variant === 'pink' ? 'bg-pink' : 'bg-cream',
      )}
    >
      <PillLabel variant={pillVariant}>{pill}</PillLabel>
      <HeadingPage>{title}</HeadingPage>
      {lead && <PageHeroLead center>{lead}</PageHeroLead>}
      {children}
    </section>
  );
}

/** h1.heading_page */
export function HeadingPage({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h1 data-split="heading" className={cn('font-display text-page font-normal uppercase leading-[.9]', className)}>
      {children}
    </h1>
  );
}

/** p.page_hero-lead (.is-center) */
export function PageHeroLead({
  children,
  center,
  className,
}: {
  children: React.ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <p
      data-anim="lead"
      className={cn('max-w-[480px] text-lead font-medium leading-[1.45]', center && 'mx-auto', className)}
    >
      {children}
    </p>
  );
}
