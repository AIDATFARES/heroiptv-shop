/**
 * Hero IPTV: central business configuration.
 *
 * Every claim the website makes about the business is read from this file
 * (or ./pricing.js). null means not confirmed: the UI hides the value
 * instead of guessing.
 */

export const site = {
  name: 'Hero IPTV',
  shortName: 'Hero IPTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['HeroIPTV', 'Hero-IPTV', 'Hero TV IPTV', 'Hero IPTV subscription', 'Hero IPTV service', 'heroiptv.shop'],
  /** Date of the last meaningful content update, used as the sitemap lastmod. */
  contentUpdated: '2026-12-11',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.heroiptv.shop',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'A straightforward IPTV subscription: 50,000+ channels, a 200,000+ title VOD library and 4K picture.',
  description:
    'Hero IPTV: the best IPTV subscription for the USA, Canada and Europe, with 50,000+ live channels and 200,000+ VOD movies and series in 4K. Free trial, 24/7 support.',
  ogImage: '/og/heroiptv-share.png',
  themeColor: '#0b1020',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hello Hero IPTV, could you explain how your subscription and plans work?',
  header: 'Hello Hero IPTV, one quick question before I order.',
  support: 'Hello Hero IPTV, I need help getting my service running.',
  help: (topic) => `Hello Hero IPTV, your help page "${topic}" did not fully solve my problem. Could you help?`,
  installation: (device) => `Hello Hero IPTV, I am setting up the service on a ${device} and I am stuck.`,
  plan: (planLabel, devices) =>
    `Hello Hero IPTV, I want the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. How do I continue?`,
  planPrice: (planLabel, devices, price) =>
    `Hello Hero IPTV, I want the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. How do I continue?`,
  channels: 'Hello Hero IPTV, can you confirm that a channel I follow is in your line-up? I will send you its name.',
  category: (name) => `Hello Hero IPTV, can you tell me what the ${name} section covers?`,
  freeTrial: 'Hello Hero IPTV, I would like a free trial so I can check the picture quality first.',
  reseller: (credits, price) =>
    credits
      ? `Hello Hero IPTV, I am interested in the ${credits}-credit reseller pack (${price}). Can we talk details?`
      : 'Hello Hero IPTV, how does your reseller program work?',
  resellerDemo: 'Hello Hero IPTV, can I see the reseller panel before I buy credits?',
  footer: 'Hello Hero IPTV, I would like to ask the team something.',
};
