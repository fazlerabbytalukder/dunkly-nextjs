import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/lib/data';
import { productView, shopOrder } from '@/lib/content/shop';

/** .shop_list-wrap > .w-dyn-list > .product_grid of .product_card */
export function ProductGrid() {
  return (
    <div className="w-full">
      <div
        role="list"
        data-ix="product_grid"
        className="grid grid-cols-3 gap-x-6 gap-y-8 max-lg:grid-cols-2 max-md:grid-cols-1"
      >
        {shopOrder.map((slug) => {
          const p = products[slug];
          return (
            <div key={slug} role="listitem" data-ix="product_item">
              <Link
                href={`/product/${slug}`}
                style={{ backgroundColor: p.mediaBg }}
                className="relative flex h-full flex-col rounded-card border-[2.5px] border-cocoa text-cocoa no-underline shadow-cocoa-8 transition-[transform,box-shadow] duration-350 ease-bounce hover:-translate-y-1.5 hover:shadow-[0_14px_0_0_#3b1e12] active:translate-y-[5px] active:shadow-[0_3px_0_0_#3b1e12]"
              >
                {p.badge && (
                  <div className="absolute -right-3 -top-4 z-[2] rounded-full border-2 border-cocoa bg-sprinkle px-3.5 py-2 text-[14px] font-extrabold [transform:rotate(8deg)]">
                    {p.badge}
                  </div>
                )}
                <div className="flex items-center justify-center px-7 pb-2 pt-7">
                  <Image
                    src={p.image}
                    alt={p.name}
                    width={800}
                    height={800}
                    sizes="240px"
                    className="h-auto w-full max-w-[240px] transition-transform duration-600 ease-bounce hover:[transform:rotate(25deg)_scale(1.08)]"
                  />
                </div>
                <div className="flex grow flex-col gap-y-2 px-7 pb-7 pt-2">
                  <div className="flex flex-col items-start justify-between gap-x-3 gap-y-2">
                    <h2 className="mb-2.5 mt-5 font-display text-[30px] font-normal leading-none">{p.name}</h2>
                    <div className="whitespace-nowrap rounded-full bg-cocoa px-3 py-1 font-body text-[17px] font-bold leading-none text-cream">
                      {p.price}
                    </div>
                  </div>
                  <p className="text-[16px] font-medium leading-[1.5]">{p.description}</p>
                  <div className="mt-auto inline-flex items-center gap-x-2.5 self-start rounded-full border-2 border-cocoa bg-cream py-2 pl-[18px] pr-2 text-[16px] font-bold">
                    <span>{productView}</span>
                    <span className="flex size-9 items-center justify-center rounded-full bg-cocoa text-[22px] font-bold leading-none text-cream">
                      +
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
