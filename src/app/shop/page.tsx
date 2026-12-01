import type { Metadata } from 'next';
import { shopHero, shopSeo } from '@/lib/content/shop';
import { PageHeroCenter, SectionWrap } from '@/components/shared/Section';
import { ProductGrid } from '@/components/shop/ProductGrid';
import { SiteAnimations } from '@/components/animation/SiteAnimations';

export const metadata: Metadata = {
  title: shopSeo.title,
  description: shopSeo.description,
  openGraph: { title: shopSeo.title, description: shopSeo.description, images: ['/og/dunkly-og.jpg'], type: 'website' },
  twitter: { card: 'summary_large_image', title: shopSeo.title, description: shopSeo.description },
};

export default function ShopPage() {
  return (
    <>
      <PageHeroCenter variant="pink" pill={shopHero.pill} pillVariant="cream" title={shopHero.title} lead={shopHero.lead} />
      <SectionWrap variant="cream">
        <ProductGrid />
      </SectionWrap>
      <SiteAnimations />
    </>
  );
}
