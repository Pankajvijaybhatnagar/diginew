import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { company, whyUs } from "@/data/site";
import { districtFaqs, districtPath, getDistrict, getState, locationServices, states } from "@/data/locations";
import { faqSchema, locationServiceSchema, locationWebPageSchema, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return states.flatMap((s) => s.districts.map((d) => ({ state: s.slug, district: d.slug })));
}

const officeFor = (d) => company.offices.find((o) => o.city.includes(d.office)) || company.offices[0];

export async function generateMetadata({ params }) {
  const { state: stateSlug, district: districtSlug } = await params;
  const state = getState(stateSlug);
  const d = getDistrict(stateSlug, districtSlug);
  if (!state || !d) return {};
  return pageMetadata({
    title: `IT Company & Website Development in ${d.name}, ${state.name}`,
    description: `Website design, app development, SEO, ERP software & financial planning in ${d.name}, ${state.name}. Serving ${d.towns.slice(0, 3).join(", ")} & nearby. Free consultation.`,
    path: districtPath(stateSlug, districtSlug),
    keywords: [
      `IT company in ${d.name}`,
      `website development company in ${d.name}`,
      `website designer in ${d.name}`,
      `app development company in ${d.name}`,
      `digital marketing agency in ${d.name}`,
      `SEO services in ${d.name}`,
      `software company in ${d.name}`,
      `financial advisor in ${d.name}`,
      `mutual fund advisor in ${d.name}`,
      ...d.towns.slice(0, 3).map((t) => `website development ${t}`),
    ],
  });
}

export default async function DistrictPage({ params }) {
  const { state: stateSlug, district: districtSlug } = await params;
  const state = getState(stateSlug);
  const d = getDistrict(stateSlug, districtSlug);
  if (!state || !d) notFound();

  const path = districtPath(state.slug, d.slug);
  const office = officeFor(d);
  const faqs = districtFaqs(d, state, office);
  const nearby = state.districts.filter((x) => x.region === d.region && x.slug !== d.slug);

  return (
    <>
      <JsonLd
        data={[
          locationWebPageSchema({ district: d, state, path, title: `IT Company & Website Development in ${d.name}, ${state.name}` }),
          locationServiceSchema({ district: d, state, path, office }),
          faqSchema(faqs),
        ]}
      />
      <PageHero
        eyebrow={`${d.name}, ${state.name}`}
        title="IT, Website & Financial Services in"
        highlight={`${d.name}.`}
        text={d.intro}
        crumbs={[
          { label: "Locations", href: "/locations" },
          { label: state.name, href: `/locations/${state.slug}` },
          { label: d.name },
        ]}
      >
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link href="#enquire" className="btn-primary px-8 py-4">
            Get a free consultation <ArrowRight className="h-5 w-5" />
          </Link>
          <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="btn-ghost px-8 py-4">
            <Phone className="h-5 w-5" /> {company.phone}
          </a>
        </div>
      </PageHero>

      {/* Quick answer — short, factual, quotable block for AI answer engines & featured snippets */}
      <section className="border-b border-navy-900/10 bg-white py-12">
        <div className="container-x max-w-4xl">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Who provides IT, website and financial services in {d.name}?
          </h2>
          <p id="quick-answer" className="mt-4 text-lg leading-relaxed text-navy-900/75">
            {company.name} provides website development, mobile app development, SEO and digital marketing, ERP and
            billing software, WhatsApp Business API, mutual fund and SIP planning, insurance and share market advisory
            to businesses and investors in {d.name}, {state.name}, including {d.towns.slice(0, -1).join(", ")} and{" "}
            {d.towns[d.towns.length - 1]}. {d.name} clients are served from the {company.name}{" "}
            {office.label.toLowerCase()} in {office.city} ({office.lines.join(", ")}). Call or WhatsApp{" "}
            {company.phone} for a free consultation.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow={`Services in ${d.name}`}
            title={`Everything your ${d.name} business needs to`}
            highlight="grow."
            text={`Technology, marketing and financial expertise for businesses and investors across ${d.name} district.`}
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {locationServices.map((s, i) => (
              <Reveal key={s.href} delay={(i % 4) * 80} variant="zoom">
                <Link
                  href={s.href}
                  className="group flex h-full flex-col rounded-3xl border border-navy-900/10 bg-white p-6 transition hover:-translate-y-1 hover:border-brand-500/50 hover:shadow-xl"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{s.title} in {d.name}</h3>
                  <p className="mt-2 flex-1 text-sm text-navy-900/60">{s.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                    Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Local relevance — the unique content that makes each page rank */}
      <section className="section bg-navy-50/50">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading center={false} eyebrow="Local Expertise" title={`Built for ${d.name}'s`} highlight="local economy." />
            <Reveal className="mt-8">
              <h3 className="text-lg font-bold">Key industries we support in {d.name}</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {d.industries.map((ind) => (
                  <span key={ind} className="rounded-full bg-navy-900 px-4 py-2 text-sm font-semibold text-white">{ind}</span>
                ))}
              </div>
            </Reveal>
            <Reveal className="mt-8">
              <h3 className="text-lg font-bold">Popular projects for {d.name} clients</h3>
              <ul className="mt-4 space-y-3">
                {d.useCases.map((u) => (
                  <li key={u} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                    <span className="text-navy-900/80">{u}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="space-y-6">
            <div className="rounded-3xl border border-navy-900/10 bg-white p-7">
              <h3 className="text-lg font-bold">Areas we serve in {d.name} district</h3>
              <ul className="mt-5 grid grid-cols-2 gap-3">
                {d.towns.map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-navy-900/75">
                    <MapPin className="h-4 w-4 shrink-0 text-brand-500" /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-navy-900 p-7 text-white">
              <h3 className="text-lg font-bold">Your nearest digi1Xprt office</h3>
              <p className="mt-1 text-sm text-white/60">{d.name} clients are served from our {office.label.toLowerCase()}:</p>
              <address className="mt-4 not-italic text-white/85">
                {office.lines.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </address>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.map)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-400 hover:text-brand-300"
              >
                Get directions <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why us */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Why digi1Xprt" title={`Why ${d.name} businesses`} highlight="choose us." />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((w, i) => (
              <Reveal key={w.title} delay={(i % 3) * 80}>
                <div className="h-full rounded-3xl border border-navy-900/10 bg-white p-7">
                  <Icon name={w.icon} className="h-8 w-8 text-brand-500" />
                  <h3 className="mt-4 text-lg font-bold">{w.title}</h3>
                  <p className="mt-2 text-sm text-navy-900/60">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-navy-50/50">
        <div className="container-x max-w-4xl">
          <SectionHeading eyebrow="FAQ" title={`Questions from ${d.name}`} highlight="clients." />
          <Reveal className="mt-12">
            <FAQ items={faqs} />
          </Reveal>
        </div>
      </section>

      {/* Nearby districts — internal links help Google discover and rank every page */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow={d.region} title="We also serve" highlight="nearby districts." />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {nearby.map((n) => (
              <Link
                key={n.slug}
                href={districtPath(state.slug, n.slug)}
                className="rounded-full border border-navy-900/15 px-5 py-2.5 text-sm font-semibold transition hover:border-brand-500 hover:bg-brand-50 hover:text-brand-600"
              >
                IT Services in {n.name}
              </Link>
            ))}
            <Link
              href={`/locations/${state.slug}`}
              className="rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-500 hover:text-navy-900"
            >
              All {state.name} districts →
            </Link>
          </div>
        </div>
      </section>

      <section id="enquire" className="section scroll-mt-24 bg-navy-50/50">
        <div className="container-x max-w-4xl">
          <SectionHeading eyebrow="Enquire Now" title="Start your project in" highlight={`${d.name}.`} />
          <Reveal className="mt-12">
            <ContactForm defaultInterest="IT Services" />
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  );
}
