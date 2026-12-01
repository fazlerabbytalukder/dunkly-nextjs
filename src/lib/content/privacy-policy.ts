import type { LegalContent } from './legal-types';

export const privacyPolicy: LegalContent = {
  meta: {
    title: 'Privacy Policy – How Dunkly Handles Your Data',
    description:
      'Read how Dunkly collects, uses, stores and protects your personal information when you browse our site, place an order or join the Dunk Club newsletter.',
  },
  pill: 'last updated · november 2026',
  title: 'privacy policy',
  lead: 'The short version: we only keep what we need to bake and deliver your donuts.',
  blocks: [
    {
      heading: 'What we collect',
      paragraphs: [
        [
          'When you order, we collect your name, email, phone number and delivery address. When you join the Dunk Club, we collect your email address. Payments are handled by our payment provider, and we never see or store your full card details.',
        ],
      ],
    },
    {
      heading: 'How we use it',
      paragraphs: [
        [
          'We use your details to bake, pack and deliver your order, to send order updates, and, if you opted in, to tell you about new flavours. We never sell your information to anyone.',
        ],
      ],
    },
    {
      heading: 'Cookies',
      paragraphs: [
        [
          'We use a small number of cookies to keep your box in the cart and to understand which pages people visit. You can turn non-essential cookies off in your browser at any time.',
        ],
      ],
    },
    {
      heading: 'Your choices',
      paragraphs: [
        [
          'You can unsubscribe from emails with one click, and you can ask us to show, correct or delete the information we hold about you by emailing hello@dunkly.co.',
        ],
      ],
    },
    {
      heading: 'Questions',
      paragraphs: [
        [
          'If anything here is unclear, get in touch and a real human will answer, usually before the next batch comes out of the oven.',
        ],
      ],
    },
  ],
};
