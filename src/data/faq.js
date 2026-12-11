export const faqCategories = [
  {
    id: 'basics',
    title: 'About Hero IPTV',
    items: [
      { q: 'What is Hero IPTV?', a: 'Hero IPTV is an IPTV subscription: television delivered through your internet connection instead of a cable box or a satellite dish. You open a player app on your Smart TV, streaming stick, phone or computer, sign in once, and get 50,000+ live channels and 200,000+ VOD movies and series. Each device has its own [setup guide](/installation/).' },
      { q: 'Is it written Hero IPTV or HeroIPTV?', a: 'Both spellings are common, and so are Hero IPTV subscription and Hero IPTV service. We write it as Hero IPTV, and anyone who types the name any of those ways ends up on this website.' },
      { q: 'What is included in every plan?', a: 'Every plan opens the same complete library: 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD streams and an EPG TV guide. Plans differ only in length and in how many screens can watch at once. The [channels page](/channels/) shows how the library is organised.' },
      { q: 'Do I need a dish, an aerial or a cable box?', a: 'None of them. You need an internet connection, a [compatible device](/devices/), a player app and the login we send you.' },
      { q: 'Can I try it for free?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can check the picture on your own TV and connection before paying.' },
      { q: 'Where can I watch Hero IPTV?', a: 'It is made for homes in the USA, Canada and Europe, and the channel library draws on countries all over the world. Living elsewhere? [Ask the team](/contact/) first and you will get an honest answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long are the plans?', a: 'You can pick 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) shows the full price of every combination and what it comes to per month.' },
      { q: 'What counts as a screen?', a: 'A screen is a device that is streaming at this moment. You can install the app on as many devices as you want; the plan decides how many may play together.' },
      { q: 'Is a 2-screen plan cheaper than two single plans?', a: 'Yes. A 2-screen plan costs 10% less than two 1-screen plans of the same length.' },
      { q: 'Can I add a screen or extend my plan later?', a: 'Usually yes. [Contact us](/contact/) with your current plan, and the team explains how to add a screen or lengthen the term.' },
      { q: 'Will my plan renew by itself?', a: 'No. The website stores no card details, so nothing renews automatically. You decide when to renew, over WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices work with it?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) explains each one.' },
      { q: 'Which player app should I choose?', a: 'It depends on the device. When you order, the team names an app that currently runs well on your model. The [login types guide](/support/getting-started/#login-types) explains what each kind of app expects.' },
      { q: 'Can I use it while travelling?', a: 'Yes. The login works on any internet connection, at home or abroad, as long as you stay within the number of screens in your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and signing in',
    items: [
      { q: 'How do I receive my login?', a: 'Once the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address in the WhatsApp chat.' },
      { q: 'Is the setup complicated?', a: 'No. You install a player, enter the login and wait for the first load. Every [install guide](/installation/) takes a few minutes, and the team can walk you through it live if you want.' },
      { q: 'Does it include a TV guide?', a: 'Yes. The EPG comes with the service and shows up in apps that support it, with what is on now and what is next. The [EPG help article](/support/getting-started/#epg-guide) explains how it works.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice through the [order form](/order/). The team confirms the payment options and activates your line on WhatsApp. The website itself never takes a payment.' },
      { q: 'What if it does not work for me?', a: 'If a technical problem stops you watching and the team cannot fix it within 5 days of purchase, you can ask for a refund. The [refund policy](/refund-policy/) has the details.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How fast should my internet be?', a: 'Plan for about 10 Mbps per Full HD stream and 25 Mbps or more per 4K stream. A network cable is steadier than Wi-Fi. The [buffering checklist](/blog/fix-iptv-buffering/) walks through each test in order.' },
      { q: 'One channel will not load. What should I do?', a: 'Open two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). More fixes sit on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When is support available?', a: 'Around the clock. WhatsApp messages about setup, playback and your account are answered 24/7.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. You enter no card details and pay nothing. The team sends your test access on WhatsApp.' },
  { q: 'What should I look at during the test?', a: 'Open several live channels, browse the TV guide and judge the picture on your own device and line. Name the channels you care about in the form, and the [plan buying guide](/blog/choose-iptv-plan/) lists more things worth checking.' },
  { q: 'What happens when the trial is over?', a: 'You are not charged. If you liked it, choose a [plan](/pricing/) and the team activates it.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Select “MAG portal” in the form and send the MAC address printed under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit pay for?', a: 'One credit covers one month of service on one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who decides my selling prices?', a: 'You do. Charge what your market accepts, and use the [profit calculator](/reseller/#calculator) for a quick margin estimate.' },
  { q: 'How do I get my panel?', a: 'Choose a credit pack and send the request on WhatsApp. After payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before I buy?', a: 'Yes. Ask for a demo on WhatsApp and the team shows you how lines are created and renewed.' },
  { q: 'Who supports my customers?', a: 'You are your clients’ first contact. Hero IPTV supports you, the reseller, on WhatsApp around the clock, and your clients can follow the public [install guides](/installation/).' },
];
