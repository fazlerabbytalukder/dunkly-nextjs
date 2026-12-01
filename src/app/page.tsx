import type { Metadata } from 'next';
import { homeSeo } from '@/lib/content/home';
import { HomeHero } from '@/components/home/HomeHero';
import { FlavourPanels } from '@/components/home/FlavourPanels';
import { DunklyWay, HomeBoxes, HomeFaq, Reviews } from '@/components/home/HomeSections';
import { SiteAnimations } from '@/components/animation/SiteAnimations';

export const metadata: Metadata = {
  title: homeSeo.title,
  description: homeSeo.description,
  openGraph: { title: homeSeo.title, description: homeSeo.description, images: ['/og/dunkly-og.jpg'], type: 'website' },
  twitter: { card: 'summary_large_image', title: homeSeo.title, description: homeSeo.description },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <FlavourPanels />
      <HomeBoxes />
      <DunklyWay />
      <Reviews />
      <HomeFaq />
      <SiteAnimations />
    </>
  );
}
