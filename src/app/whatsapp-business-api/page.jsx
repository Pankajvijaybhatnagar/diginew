import JsonLd from "@/components/JsonLd";
import { WhatsAppCTA, WhatsAppFeatures, WhatsAppHero, WhatsAppSteps } from "@/components/WhatsAppBlocks";
import { WhatsAppPricing } from "@/components/WhatsAppSection";
import { absoluteUrl, breadcrumbSchema, pageMetadata, siteUrl } from "@/lib/seo";
import { whatsapp as wa } from "@/data/site";

// Product schema so Google can show the WhatsPro name, logo and starting price.
const whatsProSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: wa.name,
  alternateName: "WhatsPro WhatsApp Business API",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: absoluteUrl("/whatsapp-business-api"),
  image: absoluteUrl("/whatspro-logo.png"),
  description: wa.text,
  offers: { "@type": "Offer", price: "999", priceCurrency: "INR", url: wa.register },
  publisher: { "@id": `${siteUrl}/#organization` },
};

export const metadata = pageMetadata({
  title: "WhatsApp Business API Provider in India",
  description:
    "Official WhatsApp Business API by digi1Xprt: team inbox, bulk campaigns, chatbots, templates and analytics. Plans from ₹999/month. Free demo.",
  path: "/whatsapp-business-api",
  keywords: [
    "WhatsApp Business API",
    "WhatsApp Cloud API India",
    "WhatsApp bulk message software",
    "WhatsApp chatbot",
    "WhatsApp team inbox",
    "WhatsPro",
    "WhatsApp marketing Delhi",
  ],
});

export default function WhatsAppBusinessApiPage() {
  return (
    <>
      <JsonLd data={[whatsProSchema, breadcrumbSchema([{ label: "IT Services", href: "/services" }, { label: "WhatsApp Business API" }])]} />
      <WhatsAppHero />
      <WhatsAppFeatures />
      <section className="section bg-gradient-to-b from-wa-50/70 via-navy-50/40 to-white">
        <div className="container-x">
          <WhatsAppPricing />
        </div>
      </section>
      <WhatsAppSteps />
      <WhatsAppCTA />
    </>
  );
}
