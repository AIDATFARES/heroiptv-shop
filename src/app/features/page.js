import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Hero IPTV Features: 4K, EPG, Xtream and M3U Login';
const description =
  'Hero IPTV features of the best IPTV subscription: 50,000+ channels, 200,000+ VOD, 4K and Full HD, EPG, Xtream or M3U login, up to 3 screens and a free trial.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV with a guide you can actually read',
    text: 'Channels are grouped by type and region, each with its logo and the programme on air. Switch between sport, news and entertainment with the remote and pin your favourites to the top.',
    points: ['50,000+ live channels', 'Now and next listings in the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/hr-screen-14.webp',
    alt: 'Hero IPTV player with local network stations listed by city, a daytime show playing and the guide timeline below',
    w: 1920,
    h: 980,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles for when live TV runs out',
    text: 'Films and series sit on their own shelves, with covers and ratings. Episodes follow season order, and most players resume at the minute you left off.',
    points: ['Movies and full series', 'Covers, ratings and short summaries', 'Resume where you stopped in most apps'],
    image: '/images/player/hr-screen-01.webp',
    alt: 'Hero IPTV 4K series category with rows of covers showing year and rating',
    w: 1920,
    h: 952,
  },
  {
    eyebrow: 'Live sport',
    title: 'Sport on any night of the week',
    text: 'Basketball, hockey, baseball, football and motorsport each have a group of their own, and many games get a dedicated channel, so the one you want is easy to reach.',
    points: ['Sports networks and single-game channels', 'Start times in the guide', 'Up to 3 screens, so each person can follow a different game'],
    image: '/images/player/hr-screen-05.webp',
    alt: 'Hero IPTV player showing a basketball channel group with one channel per game and the NBA screen playing',
    w: 1920,
    h: 946,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What a Hero IPTV subscription includes"
        lead="One Hero IPTV subscription combines live TV, an on-demand library, a TV guide and a choice of login types. This page explains what each means in daily use, so you know what you get before you compare [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight features in every Hero IPTV plan" id="all-features-title">
            Every [plan](/pricing/) includes all of them, whatever its length or number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to log in" id="login-title">
            We send the login that fits your device. The [login types guide](/support/getting-started/#login-types) covers all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads the groups, the EPG and the VOD library in one go, which is why most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>One web link that almost every player accepts, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Built for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to type it in.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Test every feature on your own TV"
        text="Request a [free trial](/free-trial/) or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Pick my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
