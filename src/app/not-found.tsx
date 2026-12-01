import type { Metadata } from 'next';
import { notFoundSeo } from '@/lib/content/not-found';
import { NotFoundHero } from '@/components/not-found/NotFoundHero';
import { SiteAnimations } from '@/components/animation/SiteAnimations';

export const metadata: Metadata = {
  title: notFoundSeo.title,
  description: notFoundSeo.description,
  openGraph: { title: notFoundSeo.title, description: notFoundSeo.description, images: ['/og/dunkly-og.jpg'], type: 'website' },
  twitter: { card: 'summary_large_image', title: notFoundSeo.title, description: notFoundSeo.description },
};

export default function NotFound() {
  return (
    <>
      <NotFoundHero />
      <SiteAnimations />
    </>
  );
}
