import type { Metadata } from 'next';
import { contactSeo as seo } from '@/lib/content/contact';
import { ContactSection } from '@/components/contact/ContactSection';
import { SiteAnimations } from '@/components/animation/SiteAnimations';

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  openGraph: { title: seo.title, description: seo.description, images: ['/og/dunkly-og.jpg'], type: 'website' },
  twitter: { card: 'summary_large_image', title: seo.title, description: seo.description },
};

export default function ContactPage() {
  return (
    <>
      <ContactSection />
      <SiteAnimations />
    </>
  );
}
