import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { products, type ProductSlug } from '@/lib/data';
import { ProductDetail } from '@/components/product/ProductDetail';
import { SiteAnimations } from '@/components/animation/SiteAnimations';

export function generateStaticParams() {
  return Object.keys(products).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = products[slug as ProductSlug];
  if (!p) return {};
  return {
    title: `${p.name} — Dunkly`,
    description: p.description,
    openGraph: { title: `${p.name} — Dunkly`, description: p.description, images: ['/og/dunkly-og.jpg'] },
  };
}

type Props = { params: Promise<{ slug: string }> };

// params are read inside <Suspense> so navigations stay instant (Next 16 cacheComponents);
// all three slugs are still fully prerendered via generateStaticParams.
export default function ProductPage({ params }: Props) {
  return (
    <Suspense fallback={null}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: Props) {
  const { slug } = await params;
  const product = products[slug as ProductSlug];
  if (!product) notFound();
  return (
    <>
      <ProductDetail product={product} />
      <SiteAnimations />
    </>
  );
}
