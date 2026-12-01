export const styleGuideMeta = {
  title: 'Style Guide – Colours, Type and UI Elements | Dunkly',
  description:
    'The Dunkly design system in one place: brand colours, display and body fonts, heading scale, buttons, pills and form styles used across the whole template.',
};

export const styleGuideHero = {
  pill: 'design system',
  title: 'style guide',
  lead: 'Every colour, font, heading, button and form style used in Dunkly, in one place.',
};

export const sgSwatches = [
  { chip: 'bg-cocoa', name: 'Cocoa', meta: '#3B1E12 · text, borders, shadows' },
  { chip: 'bg-cream', name: 'Cream', meta: '#FFF3E3 · page background' },
  { chip: 'bg-pink', name: 'Pink', meta: '#F9B9CF · hero, buttons' },
  { chip: 'bg-caramel', name: 'Caramel', meta: '#F2A541 · accents, stickers' },
  { chip: 'bg-sprinkle', name: 'Sprinkle', meta: '#FF5C9A · highlights' },
  { chip: 'bg-white', name: 'White', meta: '#FFFFFF · cards' },
] as const;

export const sgFonts = [
  { display: true, name: 'Bagel Fat One', meta: 'Display · headings, logo, big numbers' },
  { display: false, name: 'Outfit', meta: 'Body · paragraphs, labels, buttons (500–800)' },
] as const;

export const sgHeadings = {
  hero: { meta: 'H1 · heading_hero', text: 'dunked' },
  section: { meta: 'H2 · heading_section', text: 'fresh at 5am' },
  card: { meta: 'H3 · heading_card', text: 'build your box' },
  item: { meta: 'H4 · heading_item', text: 'triple cocoa crunch' },
  label: { meta: 'H5 · heading_label', text: 'baked daily, dunked twice' },
  labelSmall: { meta: 'H6 · heading_label is-small', text: 'allergens: wheat, milk, egg' },
};

export const sgText = {
  lead: {
    meta: 'Lead · body_large',
    text: 'Rich chocolate donuts, baked every morning and dunked twice in Belgian dark.',
  },
  paragraph: {
    meta: 'Paragraph · legal_text',
    before: 'Every Dunkly donut starts at 5am with real butter, free-range eggs and a slow-proved dough. ',
    link: { text: 'This is a text link', href: '/our-story' },
    after: ' inside a paragraph.',
  },
  caption: { meta: 'Caption · sg_meta', text: 'Prices include VAT. Delivery from £3.50.' },
  ul: {
    meta: 'Unordered list · sg_list',
    items: ['Box of 6 — mix any flavours', 'Box of 12 — the crowd pleaser', 'Party box — 24 donuts'],
  },
  ol: {
    meta: 'Ordered list · sg_list',
    items: ['Pick your box size', 'Choose your flavours', 'Get it delivered warm'],
  },
  quote: { meta: 'Quote · sg_quote', text: '“The best chocolate donut in the city. Not even close.”' },
};

export const sgButtons = {
  primary: { meta: 'Primary · button_primary', label: 'shop the drop', href: '/shop' },
  secondary: { meta: 'Secondary · button_secondary', label: 'chat with us', href: '/contact' },
  pills: { meta: 'Pills · pill_label', white: 'pick your dunk', cream: 'baked at 5am' },
};

export const sgForm = {
  name: { label: 'Your name', name: 'sg-name', placeholder: 'Sam Baker' },
  email: { label: 'Email', name: 'sg-email', placeholder: 'sam@email.com' },
  message: { label: 'Message', name: 'sg-message', placeholder: 'Tell us about your order' },
  submit: 'send message',
  wait: 'Please wait...',
  success: "thanks! your message is in the oven. we'll reply soon.",
  error: 'something went wrong. please check the fields and try again.',
};
