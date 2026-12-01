export const findAShopSeo = {
  title: 'Find a Dunkly Donut Shop Near You – Hours & Locations',
  description:
    "Visit a Dunkly shop near you. Find addresses, opening hours and what's fresh out of the oven today, plus where to grab a warm box of chocolate donuts nearby.",
};

export const shopHero = {
  pill: 'open 7am · till sold out',
  title: 'find a shop',
  lead: 'Three little shops, one big smell of warm chocolate. Pop in for a box, a coffee or just a sniff.',
  photo: { src: '/images/photos/dunkly-store.webp', alt: 'Dunkly shop front with fresh donuts in the window' },
  sticker: 'fresh racks',
};

export const shopsHead = {
  pill: 'our shops',
  title: 'come by warm',
  lead: 'Every shop bakes on site, so the rack you see is the rack we filled this morning.',
};

export type Shop = {
  variant: 'pink' | 'caramel' | 'white';
  tag: string;
  name: string;
  address: string;
  hours: [string, string][];
  link: { label: string; href: string };
};

const directions = { label: 'get directions →', href: 'https://maps.google.com/' };

export const shops: Shop[] = [
  {
    variant: 'pink',
    tag: 'the original',
    name: 'old town',
    address: '14 Baker Lane, Old Town',
    hours: [
      ['mon – fri', '7am – 6pm'],
      ['sat – sun', '8am – 4pm'],
    ],
    link: directions,
  },
  {
    variant: 'caramel',
    tag: 'biggest rack',
    name: 'riverside',
    address: '2 Quay Street, Riverside',
    hours: [
      ['mon – fri', '7am – 7pm'],
      ['sat – sun', '8am – 5pm'],
    ],
    link: directions,
  },
  {
    variant: 'white',
    tag: 'newest',
    name: 'north market',
    address: 'Stall 9, North Market Hall',
    hours: [
      ['tue – sat', '8am – 5pm'],
      ['sun – mon', 'closed'],
    ],
    link: directions,
  },
];

export const shopHelp = {
  title: 'Planning a party?',
  sub: 'We do towers, office boxes and wedding dunks. Tell us about it.',
  cta: { label: 'get in touch', href: '/contact' },
};
