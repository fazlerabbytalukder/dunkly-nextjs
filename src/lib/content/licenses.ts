import type { LegalContent } from './legal-types';

export const licenses: LegalContent = {
  meta: {
    title: 'Licenses – Fonts, Images and Icons Used in Dunkly',
    description:
      'All graphical assets in the Dunkly template are licensed for personal and commercial use. See the fonts, images, icons and code libraries with their licenses.',
  },
  pill: 'credits',
  title: 'licenses',
  lead: "All graphical assets in this template are licensed for personal and commercial use. If you'd like to use a specific asset, please check the license below.",
  blocks: [
    {
      heading: 'Fonts',
      paragraphs: [
        [
          'Bagel Fat One by Kyungwon Kim and Outfit by Rodrigo Fuenzalida are both licensed under the SIL Open Font License 1.1 and are free for personal and commercial use via Google Fonts.',
        ],
      ],
    },
    {
      heading: 'Images',
      paragraphs: [
        [
          'All donut, kitchen and shop images are AI-generated with Magnific (by Freepik) on a paid plan, which includes a commercial license for AI-generated content. Please replace them with your own photography before launching a live store.',
        ],
        [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.',
          { text: 'Magnific Terms of Use', href: 'https://www.magnific.com/legal/terms-of-use' },
          { text: ' · AI content & copyright', href: 'https://www.magnific.com/ai/docs/ai-content-and-copyright' },
        ],
      ],
    },
    {
      heading: 'Code libraries',
      paragraphs: [
        [
          'Animations run on GSAP through Webflow Interactions, included with Webflow. Smooth scrolling uses Lenis by darkroom.engineering, released under the MIT License and loaded from the jsDelivr CDN.',
        ],
      ],
    },
    {
      heading: 'Icons & shapes',
      paragraphs: [
        [
          'Stars, arrows and sprinkles are text characters and CSS shapes, and the scalloped edges are custom SVGs drawn for this template. You are free to use and edit them on your site.',
        ],
      ],
    },
  ],
};
