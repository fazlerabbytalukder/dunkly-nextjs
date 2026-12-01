import type { LegalContent } from './legal-types';

export const instructions: LegalContent = {
  meta: {
    title: 'Template Instructions – Editing the Dunkly Template',
    description:
      'How to edit colours, fonts, products, the cart, smooth scroll and GSAP interactions in the Dunkly Webflow template, with step-by-step notes for every section.',
  },
  pill: 'template guide',
  title: 'instructions',
  lead: 'Everything you need to make Dunkly your own, in a few minutes.',
  blocks: [
    {
      heading: 'Colours',
      paragraphs: [
        [
          'All colours live in the Variables panel under Brand and Overlay. Change Brand / Cocoa, Cream, Pink, Caramel or Sprinkle once and every section, card and button updates across the site. Sprinkle is for decoration only, so keep body text on Cocoa or Cream for good contrast.',
        ],
      ],
    },
    {
      heading: 'Fonts & sizes',
      paragraphs: [
        [
          'Headings use Bagel Fat One and body text uses Outfit, both set as Font / Display and Font / Body variables. Heading sizes use fluid Heading variables (Hero, Section, Card, Item) so they scale smoothly from desktop to phone. Swap a font in Site settings, then update the matching variable.',
        ],
      ],
    },
    {
      heading: 'Products & boxes',
      paragraphs: [
        [
          'Donuts and boxes are Ecommerce products. Open the Ecommerce panel to edit names, prices, images, taglines, ingredients and allergens. The Shop page and the product template pull everything from there automatically.',
        ],
      ],
    },
    {
      heading: 'Cart',
      paragraphs: [
        [
          'The cart opens as a slide-out drawer from the pink button in the nav. Select the Cart element in the Navigator to restyle it, and open its Cart Open state to edit the drawer layout.',
        ],
      ],
    },
    {
      heading: 'Interactions',
      paragraphs: [
        [
          'All motion is built with Webflow Interactions (GSAP), so you can edit it in the Interactions panel without code. Page load: Home · hero intro (heading letters rise, donut and seal pop in), Nav drop-in, Product page intro. Always on: Ambient loops (donut float, seal spin, sprinkle bob, ticker). Scroll reveals: one interaction per section, named Reveal · headings, flavour words, box cards, FAQ, the dunkly way, steps, stats, shop cards, contact, lineup, product grid, legal, photos, CTA bands, footer. Hover: Card lift and Sticker pop. Scroll and hover effects are turned off on tablet and phone and for visitors who prefer reduced motion. To change timing, open an interaction and edit its duration, delay or ease; to remove one, delete it from the panel.',
        ],
      ],
    },
    {
      heading: 'Smooth scroll & custom code',
      paragraphs: [
        [
          'Site settings → Custom code holds three small, commented snippets. Head: font smoothing and the Lenis stylesheet. Footer: the Lenis smooth scroll script plus a short helper for the cart.',
        ],
        [
          'Smooth scroll (Lenis) runs on desktop mouse and trackpad only. It switches itself off on touch devices, screens under 992px and for reduced motion, and pauses while the cart drawer is open. Change the feel with lerp (lower = smoother, e.g. 0.08; higher = snappier, e.g. 0.15) and wheelMultiplier (scroll distance per wheel tick). Add data-lenis-prevent to any element that should scroll natively.',
        ],
        [
          'Cart helper: the nav drop-in animation leaves a transform on .nav_bar, which would trap the fixed cart drawer inside the nav. Part 1 of the footer code clears that transform after the intro and whenever the cart opens. Keep it as long as the Nav drop-in interaction exists. To turn smooth scroll off, delete the Lenis link in Head code, the Lenis script tag and Part 2 in the footer code; Part 1 can stay.',
        ],
      ],
    },
    {
      heading: 'Images',
      paragraphs: [
        [
          'Select any image and use Replace image in the settings panel. Donut images are transparent WebP files around 800px; keep your replacements square with a transparent background for the best result.',
        ],
      ],
    },
    {
      heading: 'Forms',
      paragraphs: [
        [
          'The Dunk Club signup and the contact form are native Webflow forms. Submissions appear under Site settings, Forms. Edit the success and error messages by selecting the form and switching its state.',
        ],
      ],
    },
  ],
};
