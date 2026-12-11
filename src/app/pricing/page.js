import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { promises } from '@/data/content';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'Hero IPTV Pricing | Pick 3, 6 or 12 Months, From $5.83/mo';
const description =
  'Hero IPTV pricing: the best IPTV subscription from $35 for 3 months, with 50,000+ channels, 200,000+ VOD, 4K, EPG, a free trial and a 5-day refund window.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  const from = formatMoney(lowestPlanPrice(1));
  const jump = [
    { href: '#all-plans', n: '1', label: 'Plans', sub: `From ${from}` },
    { href: '#builder', n: '2', label: 'Plan builder', sub: 'Two clicks' },
    { href: '#trial', n: '3', label: 'Free trial', sub: 'Costs nothing' },
  ];

  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pricing"
        title="Hero IPTV subscription prices: 3, 6 or 12 months"
        lead="Whichever Hero IPTV plan you pick, you receive the same 50,000+ [live channels](/channels/), the 200,000+ VOD library, 4K and Full HD, the EPG guide, [install guides](/installation/) and 24/7 WhatsApp support. You only choose the length and the number of screens, and longer plans cost less per month."
      >
        <nav className="jump jump--three" aria-label="On this page">
          {jump.map((j) => (
            <a key={j.href} href={j.href} className="jump__item">
              <span className="jump__n">{j.n}</span>
              <span className="jump__label">{j.label}</span>
              <span className="jump__sub">{j.sub}</span>
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="Plans" title="Choose your Hero IPTV plan" id="all-title">
            Use the switch to see prices for 1, 2 or 3 screens. Two screens cost 10% less than two single plans, and every card lists what is inside.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="builder" aria-labelledby="builder-title">
        <div className="container">
          <SectionHead eyebrow="Plan builder" title="Want to build your plan step by step?" id="builder-title">
            Choose the screens, then the months. The total and the monthly cost change as you click, and the button sends that exact plan and price to the team on WhatsApp.
          </SectionHead>
          <PlanFinder headingLevel="h3" />
        </div>
      </section>

      <section className="section" id="trial" aria-labelledby="inc-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Before you pay" title="Try Hero IPTV free first" id="inc-title">
              Tell the team which device you use and which channels you cannot miss, and trial access arrives on WhatsApp. No card and no commitment.
            </SectionHead>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Get a free trial <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Ask on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <div className="grid promises promises--stack">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} selfPath={path} /></p>
                </div>
              </Reveal>
            ))}
            <div className="promise promise--link">
              <Icon name="coins" />
              <div>
                <h3>Want to resell?</h3>
                <p>The <Link href="/reseller/">reseller program</Link> runs on credit packs starting at {formatMoney(resellerConfig.packages[0].price)} rather than retail plans.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="pfaq-title">
        <div className="container faq-split">
          <SectionHead eyebrow="FAQ" title="Plan and payment questions" id="pfaq-title">
            Need something else? The [full FAQ](/faq/) also covers devices, setup and support.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="Cannot decide between two plans?"
        text="Tell us who watches and on which devices, and we will recommend a plan. Or start with a [free trial](/free-trial/)."
        primary={{ href: '/order/', label: 'Open the order form' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
