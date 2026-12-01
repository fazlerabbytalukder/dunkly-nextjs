import type { Metadata } from 'next';
import { findAShopSeo as seo, shopHero } from '@/lib/content/find-a-shop';
import { PageHeroSplit } from '@/components/story/PageHeroSplit';
import { ShopList } from '@/components/find-a-shop/ShopList';
import { SiteAnimations } from '@/components/animation/SiteAnimations';

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  openGraph: { title: seo.title, description: seo.description, images: ['/og/dunkly-og.jpg'], type: 'website' },
  twitter: { card: 'summary_large_image', title: seo.title, description: seo.description },
};

export default function FindAShopPage() {
  return (
    <>
      <PageHeroSplit variant="caramel" {...shopHero} />
      <ShopList />
      <SiteAnimations />
    </>
  );
}
