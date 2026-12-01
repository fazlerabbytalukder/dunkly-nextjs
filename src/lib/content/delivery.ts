export const deliverySeo = {
  title: 'Delivery & FAQ – Areas, Cutoff Times | Dunkly',
  description:
    'Everything about Dunkly delivery: the areas we cover, order cutoff times, how warm donuts arrive, allergens and storage, plus answers to common questions.',
};

export const deliveryHero = {
  pill: 'order by 2pm · lands warm',
  title: 'delivery & faq',
  lead: 'Everything about getting a warm box to your door, plus the questions we hear most.',
  steps: [
    { n: 1, title: 'order by 2pm', text: 'Pick your flavours and box size before 2pm for same-day delivery.', variant: 'pink' },
    { n: 2, title: 'we bake & dunk', text: 'Your box is glazed, dunked twice and packed in an insulated case.', variant: 'caramel' },
    { n: 3, title: 'lands warm', text: 'A local rider brings it straight to you, usually within 2 hours.', variant: 'white' },
  ],
} as const;

export const deliveryFees = {
  pill: 'delivery fees',
  title: 'how far we ride',
  stats: [
    { num: 'free', label: 'within 3 miles of any shop, on boxes of 12 or more' },
    { num: '$4', label: '3 to 8 miles, any box size, same-day before 2pm' },
    { num: '$9', label: '8 to 15 miles, next-morning delivery by 10am' },
  ],
};

export const deliveryFaq = {
  pill: 'good to know',
  title: 'got questions?',
  items: [
    { q: 'How fresh are they?', a: 'Baked at 5am and dunked the same morning. Nothing sits overnight, ever.' },
    { q: 'Do you deliver to me?', a: 'We deliver across the city in insulated boxes. Pop your postcode in at checkout to check.' },
    { q: "What's the order cutoff?", a: 'Order by 2pm for same-day delivery. After that, yours gets baked first thing tomorrow.' },
    { q: 'Can I mix flavours?', a: 'Always. Every box is build-your-own, so pick any combo you like.' },
    {
      q: 'What about allergens?',
      a: 'Full allergen info sits on every product page. Hazelnut crunch contains nuts, and every donut contains wheat, milk, egg and soy.',
    },
    { q: 'How long do they keep?', a: 'Best on day one, still great on day two. Keep them cool, never in the fridge.' },
    { q: 'Can I order for an event?', a: "Yes. For 5 boxes or more, give us 48 hours' notice and we'll handle the rest." },
    { q: "What if something's wrong?", a: "Message us within 24 hours with a photo and we'll replace or refund, no fuss." },
  ],
  help: { title: 'Still curious?', sub: 'We reply faster than a donut disappears.', cta: { label: 'chat with us', href: '/contact' } },
};
