import type { Metadata } from 'next';
import { seo } from '@/lib/data';
import { BuildHero } from '@/components/build-a-box/BuildHero';
import { PickASize } from '@/components/build-a-box/PickASize';
import { LineUp } from '@/components/build-a-box/LineUp';
import { SiteAnimations } from '@/components/animation/SiteAnimations';

export const metadata: Metadata = {
  title: seo.buildABox.title,
  description: seo.buildABox.description,
  openGraph: { title: seo.buildABox.title, description: seo.buildABox.description, images: ['/og/dunkly-og.jpg'], type: 'website' },
  twitter: { card: 'summary_large_image', title: seo.buildABox.title, description: seo.buildABox.description },
};

export default function BuildABoxPage() {
  return (
    <>
      <BuildHero />
      <PickASize />
      <LineUp />
      <SiteAnimations />
    </>
  );
}
