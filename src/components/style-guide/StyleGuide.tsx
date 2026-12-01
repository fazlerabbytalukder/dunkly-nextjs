import { cn } from '@/lib/cn';
import { sgButtons, sgFonts, sgHeadings, sgSwatches, sgText } from '@/lib/content/style-guide';
import { HeadingSection } from '@/components/shared/Section';
import { ButtonLink } from '@/components/shared/Button';
import { textLink } from '@/components/shared/form';
import { PillLabel } from '@/components/ui/PillLabel';
import { SgForm } from './SgForm';

const sgName = 'font-display text-[24px] leading-[1.1]';
const sgMeta = 'text-[14px] font-semibold leading-[1.4] opacity-65';
const sgList = 'my-0 pl-[22px] text-[17px] font-medium leading-[1.75]';
const sgButtonsRow = 'flex flex-wrap items-center gap-4';

/** .sg_card with .sg_head (h2.heading_card + numbered pill) */
function SgCard({ title, num, children }: { title: string; num: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-8 rounded-[32px] border-[2.5px] border-cocoa bg-white p-12 shadow-cocoa-8 max-md:gap-6 max-md:p-7">
      <div className="flex items-center justify-between gap-4 border-b-2 border-cocoa pb-6">
        <h2 className="font-display text-card font-normal leading-none">{title}</h2>
        <PillLabel>{num}</PillLabel>
      </div>
      {children}
    </div>
  );
}

/** .sg_row — meta label column + sample */
function SgRow({ meta, last, children }: { meta: string; last?: boolean; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        'grid grid-cols-[220px_1fr] items-center gap-6 pt-[22px] max-md:grid-cols-1 max-md:gap-2.5',
        last ? 'pb-0' : 'border-b-2 border-dashed border-cocoa-line pb-[22px]',
      )}
    >
      <div className={sgMeta}>{meta}</div>
      {children}
    </div>
  );
}

/** .sg_wrap — the six style-guide cards */
export function StyleGuide() {
  const h = sgHeadings;
  const t = sgText;
  const b = sgButtons;
  return (
    <div className="relative z-[1] mx-auto flex max-w-main flex-col gap-10">
      <SgCard title="colours" num="01">
        <div className="grid grid-cols-3 gap-7 max-md:grid-cols-2 max-md:gap-5">
          {sgSwatches.map((s) => (
            <div key={s.name} className="flex flex-col gap-2">
              <div className={cn('mb-2 h-[120px] rounded-[22px] border-2 border-cocoa max-md:h-[88px]', s.chip)} />
              <div className={sgName}>{s.name}</div>
              <div className={sgMeta}>{s.meta}</div>
            </div>
          ))}
        </div>
      </SgCard>

      <SgCard title="fonts" num="02">
        <div className="grid grid-cols-2 gap-7 max-md:grid-cols-1">
          {sgFonts.map((f) => (
            <div key={f.name} className="flex flex-col gap-2 rounded-[22px] border-2 border-cocoa bg-cream p-8">
              <div
                className={cn(
                  'mb-2 text-[96px] leading-none max-md:text-[72px]',
                  f.display ? 'font-display' : 'font-body font-bold',
                )}
              >
                Aa
              </div>
              <div className={sgName}>{f.name}</div>
              <div className={sgMeta}>{f.meta}</div>
            </div>
          ))}
        </div>
      </SgCard>

      <SgCard title="headings" num="03">
        <div className="flex flex-col">
          <SgRow meta={h.hero.meta}>
            <div className="mt-5 text-center font-display text-[clamp(64px,9vw,128px)] font-normal uppercase leading-[.88] tracking-[-.01em] text-cocoa">
              {h.hero.text}
            </div>
          </SgRow>
          <SgRow meta={h.section.meta}>
            <HeadingSection>{h.section.text}</HeadingSection>
          </SgRow>
          <SgRow meta={h.card.meta}>
            <h3 className="font-display text-card font-normal leading-none">{h.card.text}</h3>
          </SgRow>
          <SgRow meta={h.item.meta}>
            <h4 className="font-display text-item font-normal leading-[1.05]">{h.item.text}</h4>
          </SgRow>
          <SgRow meta={h.label.meta}>
            <h5 className="font-body text-[16px] font-extrabold uppercase leading-[1.3] tracking-[.12em]">
              {h.label.text}
            </h5>
          </SgRow>
          <SgRow meta={h.labelSmall.meta} last>
            <h6 className="font-body text-[13px] font-extrabold uppercase leading-[1.3] tracking-[.14em]">
              {h.labelSmall.text}
            </h6>
          </SgRow>
        </div>
      </SgCard>

      <SgCard title="text" num="04">
        <div className="flex flex-col">
          <SgRow meta={t.lead.meta}>
            <p className="text-[19px] font-medium leading-[1.55] max-sm:text-[17px]">{t.lead.text}</p>
          </SgRow>
          <SgRow meta={t.paragraph.meta}>
            <p className="text-[18px] font-medium leading-[1.6] max-sm:text-[16px]">
              {t.paragraph.before}
              <a href={t.paragraph.link.href} className={textLink}>
                {t.paragraph.link.text}
              </a>
              {t.paragraph.after}
            </p>
          </SgRow>
          <SgRow meta={t.caption.meta}>
            <div className={sgMeta}>{t.caption.text}</div>
          </SgRow>
          <SgRow meta={t.ul.meta}>
            <ul role="list" className={cn(sgList, 'list-disc')}>
              {t.ul.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </SgRow>
          <SgRow meta={t.ol.meta}>
            <ol role="list" className={cn(sgList, 'list-decimal')}>
              {t.ol.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </SgRow>
          <SgRow meta={t.quote.meta} last>
            <blockquote className="my-0 rounded-r-[22px] border-l-[6px] border-sprinkle bg-cream px-7 py-6 font-display text-[28px] leading-[1.25]">
              {t.quote.text}
            </blockquote>
          </SgRow>
        </div>
      </SgCard>

      <SgCard title="buttons & labels" num="05">
        <div className="flex flex-col">
          <SgRow meta={b.primary.meta}>
            <div className={sgButtonsRow}>
              <ButtonLink href={b.primary.href}>{b.primary.label}</ButtonLink>
            </div>
          </SgRow>
          <SgRow meta={b.secondary.meta}>
            <div className={sgButtonsRow}>
              <ButtonLink href={b.secondary.href} variant="secondary">
                {b.secondary.label}
              </ButtonLink>
            </div>
          </SgRow>
          <SgRow meta={b.pills.meta} last>
            <div className={sgButtonsRow}>
              <PillLabel>{b.pills.white}</PillLabel>
              <PillLabel variant="cream">{b.pills.cream}</PillLabel>
            </div>
          </SgRow>
        </div>
      </SgCard>

      <SgCard title="forms" num="06">
        <SgForm />
      </SgCard>
    </div>
  );
}
