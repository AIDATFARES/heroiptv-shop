import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Hero IPTV About Us: Who Runs the HeroIPTV Service';
const description =
  'Hero IPTV: who is behind this IPTV service, how a subscription works and what you get, 50,000+ live channels, 200,000+ VOD titles and 24/7 WhatsApp help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path, absoluteTitle: true });

const values = [
  { icon: 'doc', title: 'No fine print hidden', text: 'Plans, install guides and [policies](/terms-of-service/) are all public, so you can decide with every fact in front of you.' },
  { icon: 'devices', title: 'Your own hardware', text: 'Hero IPTV works on [devices you already own](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [install guide](/installation/) deals with a single device, so you only read the steps that apply to you.' },
  { icon: 'chat', title: 'A person answers', text: 'Your message goes to a team member who looks at your real setup. Start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About Hero IPTV"
        lead="Hero IPTV is a [4K IPTV subscription](/features/) for people who want live TV, sport and films when it suits them, without a cable contract, a dish or any technical know-how."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/hr-hero-couple.webp" alt="A couple on a sofa with takeaway food and their dog, watching TV together, the kind of evening a Hero IPTV subscription is for" width={2800} height={1200} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What we do</h2>
            <p>
              We deliver live channels and an on-demand library over your home internet, in up to 4K. You install a player on a <Link href="/devices/">device you already own</Link>, enter the login we send, and the whole line-up appears sorted by type and region.
            </p>
            <h2>How to write the name</h2>
            <p>
              The service is called Hero IPTV. You will also see it typed HeroIPTV, Hero-IPTV or simply Hero IPTV subscription, and all of those lead to this site. The name is also used by unrelated players and shops, so check that the address reads heroiptv.shop.
            </p>
            <h2>Why we built it this way</h2>
            <p>
              Hardly any household watches on a single screen. The match is on in the lounge, someone follows a series on a tablet and the news plays on a phone. Hero IPTV is arranged around that: <Link href="/pricing/">plans that are easy to compare</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Hero IPTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Our approach" title="Four ideas behind the service" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for the USA, Canada and Europe</h2>
          <p>
            Hero IPTV serves viewers in the USA, Canada and Europe. The library holds national and local channels from those regions plus packages from the rest of the world. Looking for something particular? Open the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>A panel for resellers</h2>
          <p>
            Independent sellers can offer Hero IPTV to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and prices they choose themselves.
          </p>
          <h2>Respect for rights holders</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Want a word with the Hero IPTV team?" text="Write to us on WhatsApp before you buy. Plenty of answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
