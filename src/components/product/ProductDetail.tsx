'use client'; // the add-to-cart form uses onSubmit
import Image from 'next/image';
import Link from 'next/link';
import { productShared as s, type Product } from '@/lib/data';
import { cn } from '@/lib/cn';


export function ProductDetail({ product: p }: { product: Product }) {
  const details = [
    { label: 'ingredients', text: p.ingredients },
    { label: 'allergens', text: p.allergens },
    { label: 'delivery', text: s.delivery },
  ];

  return (
    <section className="relative bg-cream px-(--page-pad) pb-[130px] pt-[150px] text-cocoa max-lg:pt-[130px] max-sm:pb-[100px] max-sm:pt-28">
      <div className="mx-auto w-full max-w-main">
        <div className="grid grid-cols-2 items-start gap-x-16 gap-y-10 max-lg:grid-cols-1">
          {/* media */}
          <div
            data-anim="pdp-media"
            style={{ backgroundColor: p.mediaBg }}
            className="sticky top-[120px] flex aspect-square items-center justify-center rounded-card border-[2.5px] border-cocoa p-10 shadow-cocoa-8 max-lg:relative max-lg:top-0 max-lg:max-w-[520px] max-sm:p-6"
          >
            <Image
              data-anim="pdp-img"
              src={p.image}
              alt={p.name}
              width={800}
              height={800}
              priority
              className="h-auto w-full max-w-[440px]"
            />
            {p.badge && (
              <div className="absolute -right-3.5 -top-[18px] rounded-full border-2 border-cocoa bg-sprinkle px-[18px] py-2.5 text-[15px] font-extrabold [transform:rotate(8deg)]">
                {p.badge}
              </div>
            )}
          </div>

          {/* info */}
          <div data-anim="pdp-info" className="flex flex-col items-start gap-y-5">
            <Link href="/shop" className="text-[15px] font-bold text-cocoa underline decoration-2 underline-offset-[5px]">
              {s.back}
            </Link>
            <h1 data-anim="pdp-title" className="font-display text-pdp font-normal uppercase leading-[.92]">
              {p.name}
            </h1>
            <div className="rounded-full bg-cocoa px-[18px] py-2 text-[20px] font-bold leading-[1.2] text-cream">{p.price}</div>
            <p className="max-w-[480px] text-lead font-medium leading-[1.5]">{p.description}</p>

            {/* add-to-cart (UI only) */}
            <div className="w-full max-w-[480px]">
              <form className="flex flex-col items-stretch" onSubmit={(e) => e.preventDefault()}>
                {p.isBox && (
                <div role="group">
                  <label htmlFor="mix" className="mb-2 block text-[15px] font-bold text-cocoa">{s.mixLabel}</label>
                  <select
                    id="mix"
                    defaultValue=""
                    className="mb-[18px] block h-[54px] w-full rounded-2xl border-2 border-cocoa bg-white px-[18px] text-[17px] font-medium text-cocoa outline-none focus:border-sprinkle"
                  >
                    <option value="">{s.mixPlaceholder}</option>
                    {s.mixOptions.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
                )}
                <label htmlFor="qty" className="mb-2 block text-[15px] font-bold text-cocoa">{s.qtyLabel}</label>
                <input
                  id="qty"
                  type="number"
                  min={1}
                  defaultValue={1}
                  className="mb-5 block h-[54px] w-24 rounded-2xl border-2 border-cocoa bg-white pl-4 pr-2 text-[17px] font-semibold text-cocoa max-sm:text-[16px]"
                />
                <button
                  type="submit"
                  className="h-[60px] rounded-full border-2 border-cocoa bg-cocoa px-7 text-center text-[18px] font-bold text-cream shadow-caramel-6"
                >
                  {s.addToCart}
                </button>
              </form>
            </div>

            <div className="mt-2 flex w-full max-w-[480px] flex-col border-t-2 border-cocoa">
              {details.map((d, i) => (
                <div
                  key={d.label}
                  className={cn(
                    'grid grid-cols-[130px_1fr] gap-x-5 border-b-2 border-cocoa py-4 max-sm:grid-cols-1 max-sm:gap-y-1',
                    i === details.length - 1 && 'border-b-0',
                  )}
                >
                  <div className="text-[13px] font-bold uppercase tracking-[.14em]">{d.label}</div>
                  <p className="text-[16px] font-medium leading-[1.5]">{d.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
