import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Hero IPTV Channels: 50,000+ Live and 200,000+ VOD';
const description =
  'Hero IPTV channels: see how 50,000+ channels and 200,000+ VOD movies and series in 4K are grouped, from sport to kids, on the best IPTV subscription.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channels & library"
        title="One login for 50,000+ live channels and 200,000+ VOD titles"
        lead="The Hero IPTV library is sorted by type and region, so live sport, news, kids’ TV and world packages stay close at hand. Every [plan](/pricing/) includes all of it, in 4K or Full HD, with the TV guide."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Inside the player" title="The library as a player app shows it" id="gallery-title">
            These captures come from a player app signed in to the service: live games next to the channel list, networks and local stations, premium drama and the on-demand shelves. Click one to open it larger.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want these channels on your own screen?</p>
              <p>Pick a <Link href="/pricing/">plan</Link>, or look up your <Link href="/devices/">device</Link> first.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="How it is arranged" title="Five areas behind one Hero IPTV login" id="groups-title">
            Channel names and packages change over time, so instead of a list that would soon be outdated, here is how the library is organised. Need one specific channel? [Ask us](/contact/) or look for it during a [free trial](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame">
              <Image src="/images/player/hr-screen-08.webp" alt="Hero IPTV player showing a British news channel with its current programme listed next to the live picture" width={1920} height={950} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Picture and guide" title="What you get on screen" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K and Full HD.</strong> Many channels and titles stream in 4K, the rest in Full HD. Your connection and device set the ceiling, as the <Link href="/blog/fix-iptv-buffering/">buffering guide</Link> explains.</span></li>
              <li><Icon name="check" /> <span><strong>A guide with real data.</strong> What is on now and next for each channel, in apps that support EPG. See <Link href="/support/getting-started/#epg-guide">how the EPG works</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>99.9% server uptime.</strong> Servers are sized for busy evenings and big events. If one channel misbehaves, the <Link href="/support/troubleshooting/">troubleshooting page</Link> lists what to try first.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Make sure your channel is there before you pay"
        text="Ask us, or look for it yourself during a [free trial](/free-trial/)."
        primary={{ href: '/pricing/', label: 'View Hero IPTV plans' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Ask about a channel"
      />
    </>
  );
}
