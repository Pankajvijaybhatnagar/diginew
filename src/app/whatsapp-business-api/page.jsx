import JsonLd from "@/components/JsonLd";
import { WhatsAppCTA, WhatsAppFeatures, WhatsAppHero, WhatsAppSteps } from "@/components/WhatsAppBlocks";
import { WhatsAppPricing } from "@/components/WhatsAppSection";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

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
      <JsonLd data={breadcrumbSchema([{ label: "IT Services", href: "/services" }, { label: "WhatsApp Business API" }])} />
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
