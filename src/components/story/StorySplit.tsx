import Image from 'next/image';
import { storySplit } from '@/lib/content/our-story';
import { SectionWrap, HeadingSection } from '@/components/shared/Section';
import { ButtonLink } from '@/components/shared/Button';
import { PillLabel } from '@/components/ui/PillLabel';

/** section_wrap.is-cream > .split_grid (.split_media + .split_content) */
export function StorySplit() {
  return (
    <SectionWrap variant="cream">
      <div className="grid grid-cols-2 items-center gap-x-[72px] gap-y-12 max-lg:grid-cols-1">
        <div data-ix="split_media" className="relative">
          <Image
            src={storySplit.img.src}
            alt={storySplit.img.alt}
            width={860}
            height={1068}
            sizes="(max-width: 991px) 100vw, 516px"
            className="block h-auto w-full rounded-card border-[2.5px] border-cocoa shadow-cocoa-8"
          />
        </div>
        <div data-ix="split_content" className="flex flex-col items-start gap-y-[22px]">
          <PillLabel variant="pink">{storySplit.pill}</PillLabel>
          <HeadingSection className="text-left">{storySplit.title}</HeadingSection>
          {storySplit.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="text-[19px] font-medium leading-[1.55] max-sm:text-[17px]">
              {p}
            </p>
          ))}
          <ButtonLink href={storySplit.cta.href}>{storySplit.cta.label}</ButtonLink>
        </div>
      </div>
    </SectionWrap>
  );
}
