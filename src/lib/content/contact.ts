export const contactSeo = {
  title: 'Contact Dunkly – Orders, Events and Questions',
  description:
    "Questions about an order, catering for an event or just want to say hi? Get in touch with the Dunkly team by form or email and we'll reply within a baking day.",
};

export const contactInfo = {
  pill: 'we reply fast',
  title: 'say hello',
  lead: "Questions, big orders or a flavour idea you can't stop thinking about? Drop us a line.",
};

export const contactMethods: { label: string; value: string; href?: string }[] = [
  { label: 'email', value: 'hello@dunkly.co', href: 'mailto:hello@dunkly.co' },
  { label: 'call the bakery', value: '+1 555 012 3456', href: 'tel:+15550123456' },
  { label: 'reply time', value: 'within 2 hours, 7am – 6pm' },
];

export const contactForm = {
  title: 'send a note',
  name: { label: 'your name', placeholder: 'Maya Rivers' },
  email: { label: 'email', placeholder: 'you@email.com' },
  topic: {
    label: "what's it about?",
    options: [
      { value: 'order', label: 'an order' },
      { value: 'event', label: 'a party or event' },
      { value: 'wholesale', label: 'wholesale' },
      { value: 'other', label: 'something else' },
    ],
  },
  message: { label: 'message', placeholder: 'Tell us everything…' },
  submit: 'send it over',
  success: "got it! we'll get back to you within one baking day.",
};
