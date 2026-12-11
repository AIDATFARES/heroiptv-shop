/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'Hero IPTV Help: Ordering, Logins and the TV Guide',
    metaDescription: 'Hero IPTV help for the best IPTV subscription: how to order, which Xtream or M3U login you get, and how the TV guide works across 50,000+ live channels.',
    intro: 'Your first day with Hero IPTV, from choosing a plan to the first channel on screen.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Pick your screens and months on the [pricing page](/pricing/) or fill in the [order form](/order/). Both open WhatsApp with your selection already written, so you only need to press send.',
          'A team member replies in the chat, confirms the price and the payment options, then activates your line. The website itself never handles money.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U and MAG portal',
        body: [
          'You get one of three login types. **Xtream Codes** means a server address with a username and password. An **M3U link** is a playlist address that most players accept. A **MAG portal** is a web address you type into a MAG box.',
          'Xtream Codes is usually the smoothest, because the app pulls channel groups, the TV guide and the VOD library in one step. An M3U link is a handy fallback for desktop players such as VLC.',
        ],
      },
      {
        slug: 'epg-guide',
        title: 'How the TV guide (EPG) works',
        body: [
          'EPG stands for electronic programme guide: the grid that shows what each channel is playing now and what comes next. Hero IPTV includes it, and it appears in every app that can read guide data.',
          'The grid may take a few minutes to fill after the first sign-in. If it stays empty, use the refresh option in the player settings or read the [empty guide fix](/support/troubleshooting/#empty-guide).',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'Hero IPTV plays inside player apps made by other companies. The right one depends on your device, so the team recommends an app that works well on your model right now.',
          'Install it and follow the [guide for your device](/installation/). The player can go on several devices; your plan decides how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Type the login exactly as it was sent. It is case-sensitive, and a trailing space causes an error. The first sync downloads the channel list and the guide, which can take a minute or two.',
          'When it finishes, star the channels you watch most so they sit at the top of the list.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and a few channels you want to test. It opens WhatsApp with your answers prepared.',
          'The team sends trial access in the chat. It costs nothing, and you choose a plan only if you are happy. Our [buying guide](/blog/choose-iptv-plan/) lists what is worth checking.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Hero IPTV Fixes: Buffering, Login and Guide Problems',
    metaDescription: 'Hero IPTV troubleshooting for the best IPTV subscription: quick fixes for buffering, a rejected login, an empty TV guide or a crashing app, with 24/7 help.',
    intro: 'Quick fixes for the problems we hear about most. If none of them works, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels freeze or buffer',
        body: [
          'Restart the device and the router, then replace Wi-Fi with a network cable. Pause large downloads, game updates and other streams in the house.',
          'Also check that you are within the screens of your plan, because a phone or second TV left playing still counts. The [buffering checklist](/blog/fix-iptv-buffering/) takes you through each test in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app rejects my login',
        body: [
          'Type the details again by hand. Watch for capital letters, a zero that looks like the letter O, and a missing “http://” or port number in the server address.',
          'If the error remains, send the [team](/contact/) a photo of the screen. We can check your line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide is empty',
        body: [
          'Guide data often appears a few minutes after the first sign-in. Open the player settings, look for “Refresh EPG” or “Update guide” and run it once.',
          'A few apps only load the guide with an Xtream Codes login. If you use an M3U link, ask us whether a different login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Only one channel fails',
        body: [
          'Open two or three other channels. If they play, the problem is that single channel, so send us its exact name and group.',
          'If nothing plays, restart the app and the router and work through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full stick is the usual cause.',
          'If it still closes, reinstall the player or ask the team for another app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'Hero IPTV Billing: Renewals, Screens and Refunds',
    metaDescription: 'Hero IPTV billing help for the best IPTV subscription value: renewing, adding screens and the 5-day refund window. Plans from $35 and no automatic renewal.',
    intro: 'Renewals, extra screens, refunds and how to keep your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Plans never renew by themselves, because this website holds no card details. Message the team before your plan ends and choose the next term in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen? Send your current plan to the [team](/contact/) and we explain how it is added to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Requesting a refund',
        body: [
          'If a technical fault blocks playback and support cannot fix it within 5 days of purchase, you can ask for a refund. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is for your own household. Do not post it online or hand it round: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
