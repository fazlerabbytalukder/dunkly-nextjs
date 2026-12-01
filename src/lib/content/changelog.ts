import type { LegalContent } from './legal-types';

export const changelog: LegalContent = {
  meta: {
    title: 'Changelog – Dunkly Webflow Template Version History',
    description:
      'Version history for the Dunkly Webflow ecommerce template. See what changed in each release, from new pages and components to fixes and new interactions.',
  },
  pill: 'version history',
  title: 'changelog',
  lead: 'Every update to the Dunkly template, freshest first.',
  blocks: [
    {
      pill: 'v1.0 · november 2026',
      heading: 'Initial release',
      paragraphs: [
        [
          'Dunkly launches with a Home page, Shop, product and category templates, Build a Box, Our Story, Find a Shop, Delivery and FAQ, Contact, legal pages, a style guide and a styled cart drawer and checkout. Includes a full variable system, Webflow Ecommerce products, GSAP-powered Webflow Interactions and desktop-only smooth scrolling.',
        ],
      ],
    },
  ],
};
