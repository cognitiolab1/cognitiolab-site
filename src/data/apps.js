// One place for facts that repeat across the site.
// Check prices, names and reviews against the live App Store listings before changing them.
export const whatsapp = 'https://wa.me/923045711724';
export const supportEmail = 'support@thecognitiolab.com';

export const apps = [
  {
    slug: 'payshift',
    name: 'PayShift',
    listingName: 'PayShift Hide Payment Shipping',
    icon: '/assets/payshift/icon.webp',
    url: 'https://apps.shopify.com/payshift',
    email: 'payshift@thecognitiolab.com',
    does: 'Hide, rename and reorder payment and shipping methods at checkout',
    price: 'Free, Pro $3.99/month',
    reviews: 8,
  },
  {
    slug: 'chargeit',
    name: 'ChargeIt',
    listingName: 'ChrgIt Payment Method Discount',
    icon: '/assets/chargeit/icon.webp',
    url: 'https://apps.shopify.com/chargeit',
    email: 'chargeit@thecognitiolab.com',
    does: 'Add a cash on delivery fee, or a discount for paying upfront',
    price: 'Free, paid from $4.99/month',
    reviews: 3,
  },
  {
    slug: 'gatekeeper',
    name: 'GateKeeper',
    listingName: 'GK: Hide Price, Lock Wholesale',
    icon: '/assets/gatekeeper/icon.webp',
    url: 'https://apps.shopify.com/gatekeeper-6',
    email: 'gatekeeper@thecognitiolab.com',
    does: 'Hide prices, lock products and block checkout until you approve someone',
    price: 'Free',
    reviews: 2,
  },
  {
    slug: 'buy-at-your-price',
    name: 'Buy At Your Price',
    listingName: 'Buy At Your Price - Name Price',
    icon: '/assets/buy-at-your-price/icon.webp',
    url: 'https://apps.shopify.com/buy-at-your-price',
    email: 'bayp@thecognitiolab.com',
    does: 'Let shoppers name their own price or donation, inside your limits',
    price: 'Free',
    reviews: 0,
  },
  {
    slug: 'routify',
    name: 'Routify',
    listingName: 'Routify: 301 & 404 Redirects',
    icon: '/assets/routify/icon.webp',
    url: 'https://apps.shopify.com/routify-seo-redirect',
    email: supportEmail,
    does: 'Find broken links and fix redirects, one at a time or in bulk',
    price: 'Free',
    reviews: 0,
  },
];

export const getApp = (slug) => apps.find((a) => a.slug === slug);
export const totalReviews = apps.reduce((sum, a) => sum + a.reviews, 0);
