import type { Metadata } from 'next';
import { ourStorySeo as seo, storyHero } from '@/lib/content/our-story';
import { PageHeroSplit } from '@/components/story/PageHeroSplit';
import { StorySplit } from '@/components/story/StorySplit';
import { StoryStats } from '@/components/story/StoryStats';
import { StoryCta } from '@/components/story/StoryCta';
import { SiteAnimations } from '@/components/animation/SiteAnimations';

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  openGraph: { title: seo.title, description: seo.description, images: ['/og/dunkly-og.jpg'], type: 'website' },
  twitter: { card: 'summary_large_image', title: seo.title, description: seo.description },
};

export default function OurStoryPage() {
  return (
    <>
      <PageHeroSplit variant="pink" {...storyHero} />
      <StorySplit />
      <StoryStats />
      <StoryCta />
      <SiteAnimations />
    </>
  );
}
