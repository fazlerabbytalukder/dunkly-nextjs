export type Variant = 'cream' | 'pink' | 'caramel' | 'cocoa' | 'white';

const D = '/images/donuts';

export const navLeft = [
  { label: 'shop', href: '/shop' },
  { label: 'build a box', href: '/build-a-box' },
  { label: 'our story', href: '/our-story' },
];
export const navRight = [
  { label: 'delivery', href: '/delivery' },
  { label: 'contact', href: '/contact' },
  { label: 'find a shop', href: '/find-a-shop' },
];
export const mobileMenu = [
  { label: 'shop', href: '/shop' },
  { label: 'build a box', href: '/build-a-box' },
  { label: 'our story', href: '/our-story' },
  { label: 'delivery', href: '/delivery' },
  { label: 'find a shop', href: '/find-a-shop' },
  { label: 'contact', href: '/contact' },
];
export const menuPill = 'order by 2pm · lands warm same-day';

export const hero = {
  pill: 'pick · pack · dunk',
  title: 'build a box',
  lead: 'Three sizes, eight flavours and zero rules. Mix and match until it feels right.',
};

export const steps = [
  { n: 1, title: 'pick a size', text: 'Six for you, a dozen to share or the party box for the whole crew.', variant: 'pink' },
  { n: 2, title: 'choose a mix', text: "Go chef's pick, all chocolate or fruity, or leave us a note with your exact line-up.", variant: 'caramel' },
  { n: 3, title: 'get it warm', text: 'Order by 2pm and your box lands warm the same day.', variant: 'white' },
] as const;

export const boxes = [
  {
    slug: 'the-six', name: 'the six', price: '$24', note: 'the everyday fix · 6 donuts', variant: 'cream', sticker: null,
    back: { src: `${D}/sprinkle-party.webp`, alt: 'Sprinkle party donut with pink and cream sprinkles' },
    front: { src: `${D}/classic-double-dark.webp`, alt: 'Box of six donuts' },
  },
  {
    slug: 'the-dozen', name: 'the dozen', price: '$44', note: 'save $10 · 12 donuts', variant: 'caramel', sticker: 'most loved ♥',
    back: { src: `${D}/salted-caramel.webp`, alt: 'Salted caramel donut with caramel ribbons' },
    front: { src: `${D}/hazelnut-crunch.webp`, alt: 'Box of twelve donuts' },
  },
  {
    slug: 'the-party', name: 'the party', price: '$82', note: 'save $26 · serves 12', variant: 'cocoa', sticker: null,
    back: { src: `${D}/cookies-and-cream.webp`, alt: 'Cookies and cream donut with cookie crumble' },
    front: { src: `${D}/triple-cocoa.webp`, alt: 'Party box of twenty-four donuts' },
  },
] as const;

export const pickASize = { pill: 'step one', title: 'pick a size' };

export const lineup = {
  pill: 'step two',
  title: 'the line-up',
  lead: 'Eight flavours, all dunked twice. Mention your favourites in the order note.',
  items: [
    { name: 'classic double dark', src: `${D}/classic-double-dark.webp`, alt: 'Classic double dark donut' },
    { name: 'hazelnut crunch', src: `${D}/hazelnut-crunch.webp`, alt: 'Hazelnut crunch donut' },
    { name: 'strawberry dip', src: `${D}/strawberry-dip.webp`, alt: 'Strawberry dip donut' },
    { name: 'sprinkle party', src: `${D}/sprinkle-party.webp`, alt: 'Sprinkle party donut' },
    { name: 'salted caramel', src: `${D}/salted-caramel.webp`, alt: 'Salted caramel donut' },
    { name: 'triple cocoa', src: `${D}/triple-cocoa.webp`, alt: 'Triple cocoa donut' },
    { name: 'cookies & cream', src: `${D}/cookies-and-cream.webp`, alt: 'Cookies and cream donut' },
    { name: 'dark orange', src: `${D}/dark-orange.webp`, alt: 'Dark orange donut' },
  ],
};

export const footer = {
  pill: 'the dunk club',
  title: 'First dibs on every fresh drop.',
  text: 'New flavours, secret menus and a free donut on your birthday. No spam, just sprinkles.',
  placeholder: 'your@email.com',
  submit: 'sign me up',
  success: "you're in the dunk club! watch your inbox for the next drop.",
  error: "hmm, that didn't go through. check your email and try again.",
  cols: [
    { title: 'shop', links: [
      { label: 'all donuts', href: '/shop' },
      { label: 'build a box', href: '/build-a-box' },
      { label: 'delivery', href: '/delivery' },
    ]},
    { title: 'dunkly', links: [
      { label: 'our story', href: '/our-story' },
      { label: 'find a shop', href: '/find-a-shop' },
      { label: 'contact us', href: '/contact' },
    ]},
    { title: 'help', links: [
      { label: 'faq', href: '/delivery' },
      { label: 'privacy', href: '/privacy-policy' },
      { label: 'terms', href: '/terms' },
      { label: 'instructions', href: '/instructions' },
      { label: 'style guide', href: '/style-guide' },
      { label: 'licenses', href: '/licenses' },
      { label: 'changelog', href: '/changelog' },
    ]},
  ],
  tagline: "life's better when it's",
  wordmark: 'dunkly',
  donuts: [
    { src: `${D}/strawberry-dip.webp`, alt: 'Strawberry dip donut with freeze-dried berries' },
    { src: `${D}/salted-caramel.webp`, alt: 'Salted caramel donut with caramel ribbons' },
    { src: `${D}/sprinkle-party.webp`, alt: 'Sprinkle party donut with pink and cream sprinkles' },
  ],
  copyright: '© 2026 dunkly donut co.',
  social: [
    { label: 'instagram', href: 'https://www.instagram.com/' },
    { label: 'tiktok', href: 'https://www.tiktok.com/' },
    { label: 'pinterest', href: 'https://www.pinterest.com/' },
  ],
  bakedNote: 'baked fresh · never frozen',
  poweredBy: { label: 'Powered by Webflow', href: 'https://webflow.com' }, // optional — remove if you like
};

export type Product = {
  name: string;
  price: string;
  description: string;
  image: string;
  mediaBg: string;
  badge: string | null;
  ingredients: string;
  allergens: string;
  /** boxes show the "mix" select; single donuts don't */
  isBox: boolean;
};

const BOX_ALLERGENS = 'wheat, milk, egg, soy, may contain tree nuts';
const STD_ALLERGENS = 'wheat, milk, egg, soy';

export const products = {
  'the-six': {
    name: 'the six', price: '$ 24.00 USD',
    description: 'The everyday fix. Six donuts, any flavours you like.',
    image: `${D}/classic-double-dark.webp`, mediaBg: '#f9b9cf', badge: null,
    ingredients: 'six donuts of your choice', allergens: BOX_ALLERGENS, isBox: true,
  },
  'the-dozen': {
    name: 'the dozen', price: '$ 44.00 USD',
    description: 'Our most loved box. Twelve donuts, save $10.',
    image: `${D}/hazelnut-crunch.webp`, mediaBg: '#f2a541', badge: 'most loved',
    ingredients: 'twelve donuts of your choice', allergens: BOX_ALLERGENS, isBox: true,
  },
  'the-party': {
    name: 'the party', price: '$ 82.00 USD',
    description: 'Twenty-four donuts for the whole crew, save $26. Serves 12.',
    image: `${D}/triple-cocoa.webp`, mediaBg: '#fff3e3', badge: null,
    ingredients: 'twenty-four donuts of your choice', allergens: BOX_ALLERGENS, isBox: true,
  },
  'classic-double-dark': {
    name: 'classic double dark', price: '$ 4.50 USD',
    description: 'Our original. Dunked twice in 70% Belgian dark, finished with cocoa curls.',
    image: `${D}/classic-double-dark.webp`, mediaBg: '#f9b9cf', badge: 'best seller',
    ingredients: 'brioche dough, 70% dark chocolate, cocoa butter, cane sugar, vanilla', allergens: STD_ALLERGENS, isBox: false,
  },
  'hazelnut-crunch': {
    name: 'hazelnut crunch', price: '$ 4.90 USD',
    description: 'Milk chocolate glaze loaded with roasted hazelnuts and a caramel drizzle.',
    image: `${D}/hazelnut-crunch.webp`, mediaBg: '#f2a541', badge: null,
    ingredients: 'brioche dough, milk chocolate, roasted hazelnuts, caramel, sea salt', allergens: 'wheat, milk, egg, soy, tree nuts', isBox: false,
  },
  'strawberry-dip': {
    name: 'strawberry dip', price: '$ 4.90 USD',
    description: 'Dark chocolate base, dipped in strawberry glaze and freeze-dried berries.',
    image: `${D}/strawberry-dip.webp`, mediaBg: '#fff3e3', badge: 'fan fave',
    ingredients: 'brioche dough, dark chocolate, strawberry glaze, freeze-dried strawberries', allergens: STD_ALLERGENS, isBox: false,
  },
  'sprinkle-party': {
    name: 'sprinkle party', price: '$ 4.50 USD',
    description: 'Milk chocolate drip with pink and cream sprinkles. Pure joy in a ring.',
    image: `${D}/sprinkle-party.webp`, mediaBg: '#f9b9cf', badge: null,
    ingredients: 'brioche dough, milk chocolate, sugar sprinkles, vanilla', allergens: STD_ALLERGENS, isBox: false,
  },
  'salted-caramel': {
    name: 'salted caramel', price: '$ 4.90 USD',
    description: 'Milk chocolate glaze, golden caramel ribbons and flaky sea salt.',
    image: `${D}/salted-caramel.webp`, mediaBg: '#f2a541', badge: 'new',
    ingredients: 'brioche dough, milk chocolate, caramel, flaky sea salt', allergens: STD_ALLERGENS, isBox: false,
  },
  'triple-cocoa': {
    name: 'triple cocoa', price: '$ 5.20 USD',
    description: 'Dark glaze, chocolate shavings and cocoa nibs. For the serious cocoa crowd.',
    image: `${D}/triple-cocoa.webp`, mediaBg: '#fff3e3', badge: 'limited',
    ingredients: 'brioche dough, dark chocolate, chocolate shavings, cocoa nibs', allergens: STD_ALLERGENS, isBox: false,
  },
  'cookies-and-cream': {
    name: 'cookies & cream', price: '$ 4.90 USD',
    description: 'White chocolate glaze, dark cookie crumble and a chocolate drizzle.',
    image: `${D}/cookies-and-cream.webp`, mediaBg: '#fff3e3', badge: null,
    ingredients: 'brioche dough, white chocolate, cocoa cookie crumble, dark chocolate', allergens: STD_ALLERGENS, isBox: false,
  },
  'dark-orange': {
    name: 'dark orange', price: '$ 4.90 USD',
    description: 'Dark chocolate with candied orange peel and fresh zest.',
    image: `${D}/dark-orange.webp`, mediaBg: '#f9b9cf', badge: null,
    ingredients: 'brioche dough, dark chocolate, candied orange peel, orange zest', allergens: STD_ALLERGENS, isBox: false,
  },
} satisfies Record<string, Product>;
export type ProductSlug = keyof typeof products;

export const productShared = {
  back: '← back to the shop',
  mixLabel: 'mix',
  mixPlaceholder: 'Select mix',
  mixOptions: ["chef's pick", 'chocolate lover', 'fruity fan'],
  qtyLabel: 'Quantity',
  addToCart: 'Add to Cart',
  allergens: 'wheat, milk, egg, soy, may contain tree nuts',
  delivery: 'Order by 2pm for same-day delivery, warm in an insulated box.',
};

export const seo = {
  buildABox: {
    title: 'Build a Box of Donuts – Mix Your Flavours | Dunkly',
    description:
      'Pick a box of 6, 12 or the 24-piece party box and mix any Dunkly flavours you like. Every donut is baked at 5am, dunked twice and delivered warm the same day.',
  },
};
