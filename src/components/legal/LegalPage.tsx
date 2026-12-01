import type { Metadata } from 'next';
import { cn } from '@/lib/cn';
import type { LegalContent, RichParagraph } from '@/lib/content/legal-types';
import { PageHeroCenter, SectionWrap } from '@/components/shared/Section';
import { textLink } from '@/components/shared/form';
import { PillLabel } from '@/components/ui/PillLabel';
import { SiteAnimations } from '@/components/animation/SiteAnimations';

/** Page metadata for a legal-style page (title + description copied from the original). */
export function legalMetadata({ meta }: LegalContent): Metadata {
  const { title, description } = meta;
  return {
    title,
    description,
    openGraph: { title, description, images: ['/og/dunkly-og.jpg'], type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

/** p.legal_text */
function LegalText({ runs }: { runs: RichParagraph }) {
  return (
    <p className="text-[18px] font-medium leading-[1.6] max-sm:text-[16px]">
      {runs.map((run, i) =>
        typeof run === 'string' ? (
          run
        ) : (
          <a key={i} href={run.href} className={textLink}>
            {run.text}
          </a>
        ),
      )}
    </p>
  );
}

/**
 * Shared layout of /privacy-policy, /terms, /instructions, /licenses, /changelog:
 * section.page_hero-center.is-pink + section.section_wrap.is-cream > .legal_card > .legal_block × n
 */
export function LegalPage({ content }: { content: LegalContent }) {
  const { pill, title, lead, blocks } = content;
  return (
    <>
      <PageHeroCenter variant="pink" pillVariant="cream" pill={pill} title={title} lead={lead} />
      <SectionWrap variant="cream" container={false}>
        <div className="mx-auto flex max-w-[820px] flex-col rounded-card border-[2.5px] border-cocoa bg-white px-12 py-6 shadow-cocoa-8 max-sm:px-[22px]">
          {blocks.map((block, i) => (
            <div
              key={block.heading}
              data-ix="legal_block"
              className={cn(
                'flex flex-col gap-y-3 py-7',
                i < blocks.length - 1 && 'border-b-2 border-cocoa',
              )}
            >
              {block.pill && <PillLabel variant="caramel">{block.pill}</PillLabel>}
              <h2 className="font-display text-item font-normal leading-[1.05]">{block.heading}</h2>
              {block.paragraphs.map((runs, j) => (
                <LegalText key={j} runs={runs} />
              ))}
            </div>
          ))}
        </div>
      </SectionWrap>
      <SiteAnimations />
    </>
  );
}
