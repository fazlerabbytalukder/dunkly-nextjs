import type { LegalContent } from './legal-types';

export const terms: LegalContent = {
  meta: {
    title: 'Terms & Conditions for Ordering – Dunkly',
    description:
      'The terms that apply when you order from Dunkly, covering pricing, payment, same-day delivery, refunds and cancellations, allergens and use of this website.',
  },
  pill: 'last updated · november 2026',
  title: 'terms & conditions',
  lead: 'The ground rules for ordering, delivery and refunds at Dunkly.',
  blocks: [
    {
      heading: 'Orders',
      paragraphs: [
        [
          'Orders placed before 2pm are baked and delivered the same day where your address is in range. Orders placed after 2pm are baked first thing the next morning.',
        ],
      ],
    },
    {
      heading: 'Prices & payment',
      paragraphs: [
        [
          'Prices are shown in US dollars and include tax unless stated. Payment is taken when you place your order through our secure checkout.',
        ],
      ],
    },
    {
      heading: 'Delivery',
      paragraphs: [
        [
          'We aim to deliver within the window shown at checkout. If nobody is home, our rider will leave the box in a safe place or bring it back to the shop for collection.',
        ],
      ],
    },
    {
      heading: 'Refunds',
      paragraphs: [
        [
          "Because donuts are fresh food, we can't take returns. If your order arrives damaged or wrong, message us within 24 hours with a photo and we'll replace it or refund you.",
        ],
      ],
    },
    {
      heading: 'Allergens',
      paragraphs: [
        [
          'All our donuts are made in a kitchen that handles wheat, milk, egg, soy and tree nuts. Please check each product page before ordering.',
        ],
      ],
    },
  ],
};
