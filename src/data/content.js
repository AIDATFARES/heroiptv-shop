/** Marketing content blocks. Every claim in this file must stay accurate for Hero IPTV. */

/**
 * Content sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, league after league', text: 'Weekend fixtures, cup nights and international windows. Kick-off times show in the guide, so you know what is on before you sit down.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, NHL and MLB', text: 'Network broadcasts plus one channel per game, handy when several fixtures begin in the same hour.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing and fight nights', text: 'Grand prix weekends, boxing cards and MMA events are gathered into separate groups, so the main event is easy to spot.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Movies from every decade', text: 'New releases and old classics live in a 200,000+ title VOD library. Each entry carries a cover, a rating and a short summary.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series, season by season', text: 'Pick a show, pick a season, press play. Most player apps remember your place, so tomorrow starts where tonight ended.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A shelf for 4K', text: 'Ultra HD channels and titles are grouped together, with Full HD copies nearby for slower connections and older screens.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News, day and night', text: 'Home and international bulletins run all hours, from the early briefing to the late analysis programmes.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Major networks and their regional affiliates are sorted by city, each showing what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, food and music', text: 'Nature, travel, cooking, reality and music channels for the evenings when no match is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Channels for children', text: 'Cartoons and kids programming have their own groups, and most apps let you lock or hide everything else.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films the whole sofa can share', text: 'Animated features and family titles in the on-demand library, waiting for a wet weekend.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from home, wherever home is', text: 'Line-ups from Europe, Latin America, Africa, the Middle East and Asia, useful if your household watches in two languages.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Select 1, 2 or 3 screens and a 3, 6 or 12-month term on the [pricing page](/pricing/). Want to try first? Request a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Message us on WhatsApp', text: 'One tap opens a prepared message. Once payment is arranged, your [Xtream, M3U or MAG login](/support/getting-started/) arrives in the same chat.', href: '/order/', cta: 'Go to the order form' },
  { n: 3, title: 'Install, log in, watch', text: 'Follow the [guide for your device](/installation/), enter the login and the channel list loads. If you get stuck, the team is one message away.', href: '/installation/', cta: 'Open the guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots (D:/iptv img/tv): app title bar cropped, upscaled
 * to 1920px wide and served without re-compression. Captions describe only
 * what is visible; the channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Sport' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: '4K movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'hr-screen-01': [1920, 952], 'hr-screen-02': [1920, 951], 'hr-screen-03': [1920, 951],
  'hr-screen-04': [1920, 951], 'hr-screen-05': [1920, 946], 'hr-screen-06': [1920, 946],
  'hr-screen-08': [1920, 950], 'hr-screen-09': [1920, 946], 'hr-screen-10': [1920, 946],
  'hr-screen-11': [1920, 952], 'hr-screen-12': [1920, 950], 'hr-screen-13': [1920, 918],
  'hr-screen-14': [1920, 980], 'hr-screen-15': [1920, 971], 'hr-screen-16': [1920, 968],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'gridiron', cat: 'sport', tag: 'American football', image: S('hr-screen-04'), title: 'A live college game and the channels around it', text: 'A football match plays in the preview while the list beside it names the other sports feeds.' },
  { id: 'series-wall', cat: 'vod', tag: '4K series', image: S('hr-screen-01'), title: 'A wall of Ultra HD series covers', text: 'Posters with year and rating fill an Ultra HD series category, next to a long column of other groups.' },
  { id: 'hoops', cat: 'sport', tag: 'Basketball', image: S('hr-screen-05'), title: 'One basketball channel per game', text: 'The basketball group lists each match by its two teams, with the NBA screen in the player.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('hr-screen-02'), title: 'An anime shelf in cover view', text: 'Long-running shows and new seasons side by side, every tile carrying a score and a release year.' },
  { id: 'diamond', cat: 'sport', tag: 'Baseball', image: S('hr-screen-06'), title: 'Baseball with its own game channels', text: 'Channels named by team and first pitch, and a batter mid-swing in the preview window.' },
  { id: 'kids-shelf', cat: 'vod', tag: 'Family', image: S('hr-screen-03'), title: 'Family and animated series', text: 'A family category sorted by date added, with cartoon and live-action artwork across the grid.' },
  { id: 'studio', cat: 'sport', tag: 'Sports TV', image: S('hr-screen-09'), title: 'Numbered premium sports channels', text: 'Sports channels listed one by one while a studio discussion plays in the player.' },
  { id: 'headlines', cat: 'live', tag: 'News', image: S('hr-screen-08'), title: 'A news group with live headlines', text: 'British news and general channels listed with their current programme, and a bulletin on screen.' },
  { id: 'paddock', cat: 'sport', tag: 'Motorsport', image: S('hr-screen-10'), title: 'A race-weekend interview', text: 'A motorsport group with channels in several languages, and a pit-lane interview in the player.' },
  { id: 'drama', cat: 'live', tag: 'Premium', image: S('hr-screen-13'), title: 'A premium drama channel', text: 'A dark period drama in the preview, and the other channels of the premium group queued beside it.' },
  { id: 'replay-a', cat: 'sport', tag: 'Soccer', image: S('hr-screen-11'), title: 'A European club replay', text: 'A replay channel mid-match, with the scoreline and match clock at the top of the picture.' },
  { id: 'networks', cat: 'live', tag: 'Networks', image: S('hr-screen-14'), title: 'Local stations of a big network', text: 'Stations listed by city, a daytime programme on air and the timeline guide along the bottom.' },
  { id: 'replay-b', cat: 'sport', tag: 'Soccer', image: S('hr-screen-12'), title: 'A second football replay', text: 'Another replay from the same competition group, with the score shown in the top corner.' },
  { id: 'regional', cat: 'live', tag: 'Local TV', image: S('hr-screen-15'), title: 'A weekend feature on a local channel', text: 'A regional station airing a travel story, with the next programmes lined up in the guide.' },
  { id: 'ice', cat: 'sport', tag: 'Hockey', image: S('hr-screen-16'), title: 'Live hockey and tonight’s schedule', text: 'An NHL game in the window, a sports channel list at the side and the programme strip beneath.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'built-in TV guide' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'main regions' },
];

export const features = [
  { icon: 'spark', title: 'Picture up to 4K', text: 'Many channels and titles stream in 4K Ultra HD, the others in Full HD. The result also depends on your screen and on [your internet line](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A TV guide on screen', text: 'The [EPG](/support/getting-started/#epg-guide) loads in supported apps, so you read the evening schedule instead of flicking through channels.' },
  { icon: 'devices', title: 'Runs on your own hardware', text: 'Add a player app to a [device you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three ways to log in', text: 'Xtream Codes, an M3U link or a MAG portal. The [login types guide](/support/getting-started/#login-types) tells you which one each app prefers.' },
  { icon: 'grid', title: 'Channels in tidy groups', text: 'Sport, news, films, kids and world TV are sorted by type and region, so the [channel line-up](/channels/) is quick to browse.' },
  { icon: 'screens', title: 'One to three screens', text: 'Install the app on as many devices as you like. The [screens in your plan](/pricing/) decide how many can play at the same time.' },
  { icon: 'chat', title: 'People answer on WhatsApp', text: 'Write to the [support team](/support/) at any hour. A real person looks at your setup and replies with a fix.' },
  { icon: 'gift', title: 'Try it before you pay', text: 'Request a [free trial](/free-trial/) and judge the picture on your own TV and connection.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial first', text: 'Request a [free trial](/free-trial/) and test Hero IPTV on your own screen before paying anything.' },
  { icon: 'plans', title: 'Readable prices', text: '[Each plan](/pricing/) shows its term, its screens and its monthly cost. No lock-in and no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for viewers in the USA, Canada and Europe, with channels gathered from all over the world.' },
];
