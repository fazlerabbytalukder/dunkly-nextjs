import type { Metadata } from 'next';
import { deliverySeo } from '@/lib/content/delivery';
import { DeliveryHero } from '@/components/delivery/DeliveryHero';
import { DeliveryFees } from '@/components/delivery/DeliveryFees';
import { DeliveryFaq } from '@/components/delivery/DeliveryFaq';
import { SiteAnimations } from '@/components/animation/SiteAnimations';

export const metadata: Metadata = {
  title: deliverySeo.title,
  description: deliverySeo.description,
  openGraph: { title: deliverySeo.title, description: deliverySeo.description, images: ['/og/dunkly-og.jpg'], type: 'website' },
  twitter: { card: 'summary_large_image', title: deliverySeo.title, description: deliverySeo.description },
};

export default function DeliveryPage() {
  return (
    <>
      <DeliveryHero />
      <DeliveryFees />
      <DeliveryFaq />
      <SiteAnimations />
    </>
  );
}
