import type { ProductSlug } from '@/lib/data';

export const shopSeo = {
  title: 'Shop All Chocolate Donuts – Dunkly Bakery',
  description:
    'Shop every Dunkly flavour in one place: rich chocolate donuts baked at 5am, dunked twice in Belgian dark and boxed by hand. Order by 2pm for same-day delivery.',
};

export const shopHero = {
  pill: 'baked this morning',
  title: 'shop the drop',
  lead: "Every flavour and every box, fresh from the 5am bake. Add a few to your box and we'll do the rest.",
};

/** CMS order of the original /shop product list */
export const shopOrder: ProductSlug[] = [
  'the-dozen',
  'triple-cocoa',
  'hazelnut-crunch',
  'classic-double-dark',
  'sprinkle-party',
  'salted-caramel',
  'the-party',
  'strawberry-dip',
  'dark-orange',
  'the-six',
  'cookies-and-cream',
];

export const productView = 'view & add';
