const D = '/images/donuts';

export const homeSeo = {
  title: 'Dunkly - Webflow Ecommerce website template',
  description:
    'Dunkly bakes rich chocolate donuts every morning at 5am, dunked twice in Belgian dark. Build a box of 6, 12 or 24, order online and get it delivered warm today.',
};

export const homeHero = {
  pill: 'baked at 5am · still warm',
  title: 'dunked daily',
  donut: { src: `${D}/classic-double-dark.webp`, alt: 'Classic double dark chocolate donut with cocoa curls' },
  seal: { href: '/product/triple-cocoa', small: 'new', big: 'triple cocoa' },
  intro: 'Rich chocolate donuts, baked fresh every morning and dunked twice in Belgian dark.',
  cta: { label: 'shop the drop', href: '/shop' },
  ticker: ['belgian dark cocoa', 'baked at 5am', 'dunked twice', 'no shortcuts', 'boxes of 6 & 12', 'delivered warm'],
};

export const flavourAddLabel = 'add to box';

export const flavours = [
  {
    panel: 'cocoa',
    pill: 'pick your dunk',
    count: '01 / 03',
    word: 'cocoa',
    donut: { src: `${D}/classic-double-dark.webp`, alt: 'Classic double dark donut' },
    tag: 'classic double dark',
    href: '/product/classic-double-dark',
    desc: 'Our original. Dunked twice in 70% Belgian dark chocolate, finished with silky cocoa curls.',
    price: '$4.50 each · baked this morning',
  },
  {
    panel: 'hazel',
    pill: 'pick your dunk',
    count: '02 / 03',
    word: 'hazel',
    donut: { src: `${D}/hazelnut-crunch.webp`, alt: 'Hazelnut crunch donut' },
    tag: 'hazelnut crunch',
    href: '/product/hazelnut-crunch',
    desc: 'Milk chocolate glaze loaded with roasted hazelnuts and a slow drizzle of salted caramel.',
    price: '$4.90 each · contains nuts',
  },
  {
    panel: 'berry',
    pill: 'pick your dunk',
    count: '03 / 03',
    word: 'berry',
    donut: { src: `${D}/strawberry-dip.webp`, alt: 'Strawberry dip donut' },
    tag: 'strawberry dip',
    href: '/product/strawberry-dip',
    desc: 'Dark chocolate base, dipped in real strawberry glaze and topped with crunchy berry bits.',
    price: '$4.90 each · limited batch',
  },
] as const;

export const homeBoxes = {
  pill: 'pick · pack · dunk',
  title: 'build your box',
  lead: 'Mix any flavours you like. We bake at 5am and ship them warm, straight to your door.',
  cta: 'add box',
};

export const dunklyWay = {
  pill: 'our promise',
  title: 'the dunkly way',
  lead: 'Four rules we never break. Not on Mondays, not on holidays, not ever.',
  donut: { src: `${D}/triple-cocoa.webp`, alt: 'Triple cocoa donut' },
  badge: 'since 5am',
  rows: [
    { title: 'belgian cocoa', text: '70% dark, never compound. Melted by hand each morning.' },
    { title: 'baked at 5am', text: 'Small batches, real ovens, actual humans. Never, ever frozen.' },
    { title: 'dunked twice', text: 'One dip to coat it. A second dip to make it unforgettable.' },
    { title: 'delivered warm', text: 'Insulated boxes and local riders, at your door within hours.' },
  ],
};

export type AvatarColor = 'pink' | 'cream' | 'cocoa' | 'caramel' | 'sprinkle';

export const reviews = {
  pill: 'the verdict is in',
  title: 'dunkers say',
  lead: "12,400 boxes later, here's what our dunkers keep telling us. Keep scrolling for the love.",
  avatars: [
    { label: 'm', color: 'pink' },
    { label: 't', color: 'cream' },
    { label: 'p', color: 'cocoa' },
    { label: '+12k', color: 'sprinkle' },
  ] as { label: string; color: AvatarColor }[],
  score: '4.9',
  stars: '★★★★★ 12,400 happy dunkers',
  cards: [
    {
      variant: 'cream',
      quote: '“Honestly ruined every other donut for me. The cocoa one is dangerous.”',
      avatar: { label: 'm', color: 'pink' },
      name: 'maya r.',
      item: 'classic double dark',
    },
    {
      variant: 'pink',
      quote: "“I drove forty minutes for a box of six. I'd do it again tomorrow.”",
      avatar: { label: 't', color: 'cream' },
      name: 'tasha w.',
      item: 'strawberry dip',
    },
    {
      variant: 'cocoa',
      quote: "“The hazelnut crunch is the best thing I've eaten this year. Easily.”",
      avatar: { label: 'p', color: 'caramel' },
      name: 'priya s.',
      item: 'hazelnut crunch',
    },
    {
      variant: 'white',
      quote: "“Arrived warm. WARM. I don't know how and I don't want to know.”",
      avatar: { label: 'j', color: 'sprinkle' },
      name: 'jordan t.',
      item: 'the dozen',
    },
  ] as {
    variant: 'cream' | 'pink' | 'cocoa' | 'white';
    quote: string;
    avatar: { label: string; color: AvatarColor };
    name: string;
    item: string;
  }[],
};

export const homeFaq = {
  pill: 'good to know',
  title: 'got questions?',
  lead: 'Everything you need to know before your first dunk.',
  items: [
    { badge: 'cream', q: 'How fresh are they?', a: 'Baked at 5am and dunked the same morning. Nothing sits overnight, ever.' },
    {
      badge: 'pink',
      q: 'Do you deliver to me?',
      a: 'We deliver across the city in insulated boxes. Pop your postcode in at checkout to check.',
    },
    {
      badge: 'caramel',
      q: "What's the order cutoff?",
      a: 'Order by 2pm for same-day delivery. After that, yours gets baked first thing tomorrow.',
    },
    { badge: 'pink', q: 'Can I mix flavours?', a: 'Always. Every box is build-your-own, so pick any combo you like.' },
    {
      badge: 'caramel',
      q: 'What about allergens?',
      a: 'Full allergen info sits on every product page. Hazelnut crunch contains nuts.',
    },
    { badge: 'cream', q: 'How long do they keep?', a: 'Best on day one, still great on day two. Keep them cool, never in the fridge.' },
  ] as { badge: 'cream' | 'pink' | 'caramel'; q: string; a: string }[],
  help: { title: 'Still curious?', sub: 'We reply faster than a donut disappears.', cta: { label: 'chat with us', href: '/contact' } },
};
