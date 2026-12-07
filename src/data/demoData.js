export const STORAGE_KEY = 'marketmate_ai_state_v1';

export const BUSINESS_CATEGORIES = [
  'Café & Bakery',
  'Restaurant & Bistro',
  'Local Retail Shop',
  'Home Bakery & Kitchen',
  'Salon & Wellness',
  'Fitness & Studio',
];

export const BUSINESS_TONES = [
  'Friendly & Cozy',
  'Modern & Minimal',
  'Warm & Family-Oriented',
  'Playful & Upbeat',
  'Artisanal & Craft',
];

export const PLATFORMS = ['Instagram', 'WhatsApp', 'Facebook'];

export const CONTENT_TYPES = [
  'Product Spotlight',
  'Weekend Special',
  'Customer Story',
  'Flash Promo',
];

export const INITIAL_DEMO_STATE = {
  auth: {
    isAuthenticated: false,
    userName: 'Maya Lin',
    userEmail: 'maya@brewandbloom.local',
    isDemoMode: true,
  },
  business: {
    name: 'Brew & Bloom Café',
    category: 'Café & Bakery',
    location: 'Downtown',
    tone: 'Friendly & Cozy',
  },
  products: [
    { id: 'prod-1', name: 'Iced Caramel Latte', price: 4.5 },
    { id: 'prod-2', name: 'Artisan Croissant', price: 3.5 },
    { id: 'prod-3', name: 'Weekday Study Combo', price: 6.99 },
  ],
  engagement7d: [
    { label: 'Mon', reach: 1420, clicks: 195 },
    { label: 'Tue', reach: 1680, clicks: 240 },
    { label: 'Wed', reach: 1590, clicks: 228 },
    { label: 'Thu', reach: 1890, clicks: 278 },
    { label: 'Fri', reach: 2140, clicks: 315 },
    { label: 'Sat', reach: 2010, clicks: 302 },
    { label: 'Sun', reach: 1720, clicks: 282 },
  ],
  engagement30d: [
    { label: 'Wk 1', reach: 7850, clicks: 1120 },
    { label: 'Wk 2', reach: 9120, clicks: 1340 },
    { label: 'Wk 3', reach: 10640, clicks: 1590 },
    { label: 'Wk 4', reach: 12450, clicks: 1840 },
  ],
  suggestionSeed: 0,
  segmentSeed: 0,
  campaignSeed: 0,
  campaignTasks: [
    {
      id: 'task-1',
      day: 'Day 1',
      task: 'Post morning Iced Caramel Latte reel highlighting Downtown pickup',
      platform: 'Instagram',
      completed: true,
    },
    {
      id: 'task-2',
      day: 'Day 2',
      task: 'Send Weekday Study Combo menu card to VIP regulars broadcast list',
      platform: 'WhatsApp',
      completed: true,
    },
    {
      id: 'task-3',
      day: 'Day 4',
      task: 'Share behind-the-scenes Artisan Croissant bake schedule for neighborhood families',
      platform: 'Facebook',
      completed: true,
    },
    {
      id: 'task-4',
      day: 'Day 5',
      task: 'Publish 24-hour flash afternoon coffee pairing story poll',
      platform: 'Instagram',
      completed: false,
    },
    {
      id: 'task-5',
      day: 'Day 7',
      task: 'Send weekend group brunch pre-order reminder with pickup window',
      platform: 'WhatsApp',
      completed: false,
    },
  ],
  studioDraft: {
    productId: 'prod-1',
    platform: 'Instagram',
    contentType: 'Product Spotlight',
    caption:
      'Slow mornings hit different at Brew & Bloom Café in Downtown. Cool down with our signature Iced Caramel Latte — silky espresso layered over cold milk and house-made caramel.\n\nSwing by before noon or tap our link to reserve yours ahead of the rush.\n\n#BrewAndBloom #DowntownCafe #IcedCaramelLatte #SupportLocal #MorningRitual',
    offer: 'Show this post at the counter for $1 off your Iced Caramel Latte before 11:00 AM.',
  },
};

export function getDashboardSuggestions(business, products, seed = 0) {
  const topProduct = products[0]?.name || 'your top seller';
  const secondProduct = products[1]?.name || 'your signature combo';
  const comboProduct = products[2]?.name || topProduct;

  const pools = [
    [
      {
        id: 'sug-1',
        badge: 'HIGH IMPACT',
        title: `Bundle ${topProduct} with ${secondProduct}`,
        detail: `Morning orders at ${business.name} convert 28% better when paired as a two-item special for ${business.location} commuters.`,
      },
      {
        id: 'sug-2',
        badge: 'RECOMMENDED',
        title: 'Schedule 8:30 AM WhatsApp broadcast',
        detail: `Repeat ${business.category.toLowerCase()} buyers open WhatsApp updates 2.4x faster than afternoon social posts.`,
      },
      {
        id: 'sug-3',
        badge: 'OPTIMIZATION',
        title: `Highlight ${comboProduct} on Instagram Stories`,
        detail: `Use your ${business.tone.toLowerCase()} voice with a clear pickup callout to capture mid-week foot traffic.`,
      },
    ],
    [
      {
        id: 'sug-4',
        badge: 'HIGH IMPACT',
        title: `Launch a 2-for-1 happy hour on ${secondProduct}`,
        detail: `Slow 2 PM–4 PM hours in ${business.location} can grow daily orders by 19% with a same-day Neighborhood Flash Promo.`,
      },
      {
        id: 'sug-5',
        badge: 'RECOMMENDED',
        title: `Pin ${topProduct} pricing on Facebook Local`,
        detail: `Local shoppers check transparent prices before visiting — clear menu callouts lift walk-in conversion.`,
      },
      {
        id: 'sug-6',
        badge: 'OPTIMIZATION',
        title: 'Add a quick QR loyalty card at checkout',
        detail: `Turn first-time ${business.name} visitors into repeat weekly customers with a 5th-visit perk.`,
      },
    ],
  ];

  return pools[seed % pools.length];
}

export function getCustomerSegments(business, products, seed = 0) {
  const p1 = products[0]?.name || 'Signature Beverage';
  const p2 = products[1]?.name || 'Fresh Pastry';
  const p3 = products[2]?.name || 'Value Combo';

  const variants = [
    [
      {
        id: 'seg-students',
        name: 'College Students',
        share: 42,
        tags: ['Morning Rush', 'Budget-Friendly', 'Wi-Fi Regulars'],
        summary: `High-frequency visitors around ${business.location} looking for fast, affordable pick-me-ups between classes.`,
        offer: `Student Focus Pass: Pair ${p3} with a free upgrade on ${p1} weekdays 9 AM–2 PM.`,
      },
      {
        id: 'seg-remote',
        name: 'Remote Workers',
        share: 35,
        tags: ['Midday Coworking', 'Repeat Buyers', 'WhatsApp Opt-In'],
        summary: `Solo professionals who value a ${business.tone.toLowerCase()} atmosphere and steady afternoon orders.`,
        offer: `Workday Table Bundle: ${p1} + ${p2} + reserved power-outlet seating until 5 PM.`,
      },
      {
        id: 'seg-families',
        name: 'Local Families',
        share: 23,
        tags: ['Weekend Brunch', 'Group Orders', 'Neighborhood Loyalty'],
        summary: `Weekend shoppers from ${business.location} ordering multi-item treats for pickup or relaxed seating.`,
        offer: `Weekend Family Box: 4x ${p2} + 2x ${p1} at 15% off every Saturday & Sunday.`,
      },
    ],
    [
      {
        id: 'seg-students',
        name: 'College Students',
        share: 44,
        tags: ['Exam Prep', 'Instagram Discovery', 'Group Study'],
        summary: `Discovery-driven regulars in ${business.location} who respond strongly to visual Reels and limited-time combos.`,
        offer: `Study Group Saver: Buy 2 ${p3} sets and get a complimentary ${p2} for the table.`,
      },
      {
        id: 'seg-remote',
        name: 'Remote Workers',
        share: 33,
        tags: ['Daily Ritual', 'Pre-Order Friendly', 'High Ticket'],
        summary: `Predictable weekday customers at ${business.name} who appreciate quick WhatsApp menu drops.`,
        offer: `Morning Skip-the-Line: Pre-order ${p1} + ${p2} via WhatsApp for 10% loyalty credit.`,
      },
      {
        id: 'seg-families',
        name: 'Local Families',
        share: 23,
        tags: ['Saturday Morning', 'Shareable Packs', 'Facebook Referrals'],
        summary: `Value-focused household buyers who bring repeat word-of-mouth referrals across ${business.location}.`,
        offer: `Neighborhood Picnic Pack: Bundle 4x ${p2} with any two cold drinks for weekend pickup.`,
      },
    ],
  ];

  return {
    personas: variants[seed % variants.length],
    channels:
      seed % 2 === 0
        ? [
            { channel: 'Instagram', share: 44 },
            { channel: 'WhatsApp', share: 31 },
            { channel: 'Facebook', share: 17 },
            { channel: 'Walk-in QR', share: 8 },
          ]
        : [
            { channel: 'Instagram', share: 41 },
            { channel: 'WhatsApp', share: 34 },
            { channel: 'Facebook', share: 16 },
            { channel: 'Walk-in QR', share: 9 },
          ],
  };
}

export function generateStudioContent({ business, product, platform, contentType, variant = 0 }) {
  const prodName = product?.name || 'House Special';
  const prodPrice = product ? `$${Number(product.price).toFixed(2)}` : '$5.00';
  const bizName = business.name || 'Our Shop';
  const location = business.location || 'Neighborhood';
  const tone = business.tone || 'Friendly & Cozy';
  const tagSlug = bizName.replace(/[^a-zA-Z0-9]/g, '');
  const locSlug = location.replace(/[^a-zA-Z0-9]/g, '');

  const toneLead =
    tone === 'Modern & Minimal'
      ? `Clean craft, zero clutter. ${prodName} (${prodPrice}) is ready at ${bizName}.`
      : tone === 'Playful & Upbeat'
        ? `Good mood alert in ${location}! Our ${prodName} (${prodPrice}) is waiting for you at ${bizName}.`
        : tone === 'Artisanal & Craft'
          ? `Made in small batches in ${location}. Taste the care behind ${prodName} (${prodPrice}) at ${bizName}.`
          : tone === 'Warm & Family-Oriented'
            ? `Bring someone you love to ${bizName} in ${location} for our comforting ${prodName} (${prodPrice}).`
            : `Slow down and enjoy the moment at ${bizName} in ${location} — today’s highlight is ${prodName} (${prodPrice}).`;

  const typeBody = {
    'Product Spotlight': `Crafted fresh daily for our ${location} neighbors. Stop by today and make ${prodName} part of your routine.`,
    'Weekend Special': `This weekend only: treat yourself and a friend to ${prodName} before our daily batch sells out.`,
    'Customer Story': `"Honestly the highlight of my week in ${location}!" — Thank you to our regulars for making ${prodName} a local favorite.`,
    'Flash Promo': `Today only from 2 PM to 5 PM: drop by ${bizName} for a fast afternoon pickup on ${prodName}.`,
  }[contentType];

  const platformWrap =
    platform === 'WhatsApp'
      ? {
          cta: `Reply "ORDER" to reserve your ${prodName} for express pickup at ${bizName} (${location}).`,
          hashtags: '',
        }
      : platform === 'Facebook'
        ? {
            cta: `Visit us in ${location} or message our page to hold yours today.\n\n#${tagSlug} #${locSlug} #SmallBusinessLocal #${contentType.replace(/\s+/g, '')}`,
            hashtags: '',
          }
        : {
            cta: `Save this post for your next ${location} stop.\n\n#${tagSlug} #${locSlug} #ShopLocal #${prodName.replace(/[^a-zA-Z0-9]/g, '')}`,
            hashtags: '',
          };

  const altLine =
    variant % 2 === 1
      ? `\n\nFreshly prepped right here in ${location} — limited afternoon quantities available.`
      : '';

  const caption = `${toneLead}\n\n${typeBody}${altLine}\n\n${platformWrap.cta}`;

  const offers = [
    `Mention "${platform.toUpperCase()}15" at ${bizName} for 15% off ${prodName} today.`,
    `Buy one ${prodName} (${prodPrice}) and get a second at half price between 2 PM – 5 PM.`,
    `Free size/portion upgrade on ${prodName} when you show this ${platform} message in ${location}.`,
  ];

  return {
    caption,
    offer: offers[variant % offers.length],
  };
}

export function generateSevenDayCampaign(business, products, seed = 0) {
  const p1 = products[0]?.name || 'Signature Item';
  const p2 = products[1]?.name || p1;
  const p3 = products[2]?.name || p1;
  const loc = business.location || 'Neighborhood';

  const templates = [
    [
      {
        day: 'Day 1',
        task: `Launch ${p1} photo spotlight tailored to ${loc} morning commuters`,
        platform: 'Instagram',
      },
      {
        day: 'Day 2',
        task: `Broadcast early-bird ${p3} pickup menu to WhatsApp regulars`,
        platform: 'WhatsApp',
      },
      {
        day: 'Day 4',
        task: `Post customer favorite review featuring ${p2} on local neighborhood feed`,
        platform: 'Facebook',
      },
      {
        day: 'Day 5',
        task: `Run 3-hour afternoon flash bundle on ${p1} + ${p2}`,
        platform: 'Instagram',
      },
      {
        day: 'Day 7',
        task: `Send Sunday family pre-order reminder with quick pickup slot`,
        platform: 'WhatsApp',
      },
    ],
    [
      {
        day: 'Day 1',
        task: `Share a 15-second behind-the-scenes prep clip for ${p2}`,
        platform: 'Instagram',
      },
      {
        day: 'Day 3',
        task: `Send mid-week "Bring a Friend" ${p1} pass to WhatsApp VIPs`,
        platform: 'WhatsApp',
      },
      {
        day: 'Day 4',
        task: `Pin weekend hours & ${p3} pricing card for ${loc} shoppers`,
        platform: 'Facebook',
      },
      {
        day: 'Day 6',
        task: `Post weekend story countdown for limited ${p2} batch`,
        platform: 'Instagram',
      },
      {
        day: 'Day 7',
        task: `Follow up with a thank-you note & next week preview poll`,
        platform: 'WhatsApp',
      },
    ],
  ];

  const chosen = templates[seed % templates.length];
  return chosen.map((item, idx) => ({
    id: `camp-${Date.now()}-${idx}`,
    day: item.day,
    task: item.task,
    platform: item.platform,
    completed: false,
  }));
}
