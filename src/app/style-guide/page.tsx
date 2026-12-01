import type { Metadata } from 'next';
import { styleGuideHero, styleGuideMeta } from '@/lib/content/style-guide';
import { PageHeroCenter, SectionWrap } from '@/components/shared/Section';
import { StyleGuide } from '@/components/style-guide/StyleGuide';
import { SiteAnimations } from '@/components/animation/SiteAnimations';

const { title, description } = styleGuideMeta;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: ['/og/dunkly-og.jpg'], type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
};

export default function StyleGuidePage() {
  return (
    <>
      <PageHeroCenter variant="pink" pillVariant="cream" {...styleGuideHero} />
      <SectionWrap variant="cream" container={false}>
        <StyleGuide />
      </SectionWrap>
      <SiteAnimations />
    </>
  );
}
