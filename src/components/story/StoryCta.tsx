import Image from 'next/image';
import { storyCta } from '@/lib/content/our-story';
import { SectionWrap, HeadingSection, SectionLead } from '@/components/shared/Section';
import { ButtonLink } from '@/components/shared/Button';

/** section_wrap.is-caramel > .cta_card with the floating .cta_donut */
export function StoryCta() {
  return (
    <SectionWrap variant="caramel">
      <div
        data-ix="cta_card"
        className="relative flex items-center gap-x-12 gap-y-8 rounded-card border-[2.5px] border-cocoa bg-cream p-14 shadow-cocoa-8 max-lg:flex-col max-lg:items-start max-sm:px-6 max-sm:py-9"
      >
        <Image
          data-ix="cta_donut"
          src={storyCta.donut.src}
          alt={storyCta.donut.alt}
          width={800}
          height={800}
          sizes="240px"
          className="h-auto w-[240px] shrink-0 [transform:rotate(-12deg)] max-lg:w-[180px]"
        />
        <div className="flex flex-col items-start gap-y-5">
          <HeadingSection>{storyCta.title}</HeadingSection>
          <SectionLead>{storyCta.lead}</SectionLead>
          <ButtonLink href={storyCta.cta.href}>{storyCta.cta.label}</ButtonLink>
        </div>
      </div>
    </SectionWrap>
  );
}
