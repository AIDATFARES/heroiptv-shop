import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Hero IPTV Order: Buy a Subscription on WhatsApp';
const description =
  'Hero IPTV order form: pick your screens and months, send one WhatsApp message and get the best IPTV subscription with 50,000+ channels, free trial available.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Order your Hero IPTV plan"
        lead="Choose a plan, the number of screens and your device, and Hero IPTV prepares the WhatsApp message for you. A team member then confirms the total, the payment and the activation in the chat. Want to compare first? Look at [all prices](/pricing/) or the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
