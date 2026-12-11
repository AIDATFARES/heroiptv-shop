import Link from 'next/link';
import Icon from '@/components/Icon';
import { ContactForm } from '@/components/Forms';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero } from '@/components/ui';
import { facts, site, whatsappMessages } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Hero IPTV Contact: WhatsApp Help, 24/7';
const description =
  'Hero IPTV contact: message the team on WhatsApp at any hour for plan advice, setup help or a free trial of the best IPTV subscription with 50,000+ channels.';
const path = '/contact/';

export const metadata = buildMetadata({ title, description, path });

const expect = [
  { icon: 'clock', title: 'When we reply', text: `The team is reachable ${facts.supportHours || 'around the clock'}, including weekends and holidays.` },
  { icon: 'search', title: 'Want an answer right now?', text: 'A lot of fixes are already written up in the support centre and the FAQ.', href: '/support/', cta: 'Browse the help articles' },
  { icon: 'doc', title: 'What speeds things up', text: 'Your device model, the player app you use and a photo of any error message. Send those three and one reply is usually enough.' },
];

export default function ContactPage() {
  const crumbs = [{ name: 'Contact', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'ContactPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Contact"
        title="Contact the Hero IPTV team"
        lead="WhatsApp is the fastest way to reach Hero IPTV, at any hour. Ask about [plans](/pricing/), check a channel, request a [free trial](/free-trial/) or get help with [installing](/installation/)."
      />

      <section className="section">
        <div className="container contact-grid">
          <ContactForm />
          <div className="contact-side">
            <div className="card contact-card contact-card--wa">
              <div className="icon-badge"><Icon name="whatsapp" /></div>
              <h2>Chat on WhatsApp</h2>
              <p>No form needed. Start a chat straight away.</p>
              <WhatsAppButton message={whatsappMessages.general} block>Chat on WhatsApp</WhatsAppButton>
            </div>
            {site.contact.email && (
              <div className="card contact-card">
                <div className="icon-badge"><Icon name="mail" /></div>
                <h2>Email</h2>
                <p><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
              </div>
            )}
            {expect.map((e) => (
              <div key={e.title} className="card card--quiet contact-tip">
                <Icon name={e.icon} />
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                  {e.href && <Link href={e.href} className="text-link">{e.cta} <Icon name="arrow" /></Link>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
