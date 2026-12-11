import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { allFaq, faqCategories } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Hero IPTV FAQ: Trial, Screens, Devices and Refunds';
const description =
  'Hero IPTV FAQ: straight answers on the best IPTV subscription, from the free trial, screens and devices to 50,000+ channels, 200,000+ VOD and refunds.';
const path = '/faq/';

export const metadata = buildMetadata({ title, description, path });

export default function FaqPage() {
  const crumbs = [{ name: 'FAQ', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'FAQPage' }), breadcrumbLd(crumbs), faqLd(allFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="FAQ"
        title="Hero IPTV: your questions answered"
        lead="What people ask Hero IPTV before and after subscribing, sorted by topic. For step-by-step fixes, open the [support centre](/support/)."
      >
        <nav aria-label="FAQ topics" className="chip-row">
          {faqCategories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="chip">{c.title}</a>
          ))}
        </nav>
      </PageHero>

      <section className="section">
        <div className="container faq-layout">
          {faqCategories.map((c, i) => (
            <div key={c.id} id={c.id} className="faq-group">
              <h2><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span> {c.title}</h2>
              <FaqAccordion items={c.items} defaultOpen={-1} />
            </div>
          ))}
          <p className="muted">
            Looking for setup steps? Every device has its own <Link href="/installation/">install guide</Link>.
          </p>
        </div>
      </section>

      <CtaBand
        title="Your question is not here?"
        text="A team member answers on WhatsApp at any hour, or write through the [contact page](/contact/)."
        primary={{ href: '/free-trial/', label: 'Get a free trial' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
