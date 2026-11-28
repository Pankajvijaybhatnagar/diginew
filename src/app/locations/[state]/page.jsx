import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin } from "lucide-react";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { districtPath, getState, states } from "@/data/locations";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return states.map((s) => ({ state: s.slug }));
}

export async function generateMetadata({ params }) {
  const { state: slug } = await params;
  const state = getState(slug);
  if (!state) return {};
  return pageMetadata({
    title: `IT Company & Website Development in ${state.name} — All Districts`,
    description: `Website development, apps, SEO, ERP software and financial planning across all ${state.districts.length} districts of ${state.name}: ${state.districts.slice(0, 6).map((d) => d.name).join(", ")} and more.`,
    path: `/locations/${state.slug}`,
    keywords: [`IT company in ${state.name}`, `website development company in ${state.name}`, `digital marketing agency ${state.name}`, `software company ${state.name}`],
  });
}

export default async function StatePage({ params }) {
  const { state: slug } = await params;
  const state = getState(slug);
  if (!state) notFound();

  return (
    <>
      <PageHero
        eyebrow={`Areas We Serve · ${state.name}`}
        title="IT, Website & Financial Services across"
        highlight={`${state.name}.`}
        text={state.intro}
        crumbs={[{ label: "Locations", href: "/locations" }, { label: state.name }]}
      />

      {state.regions.map((region, ri) => (
        <section key={region} className={`section ${ri % 2 ? "bg-navy-50/50" : ""}`}>
          <div className="container-x">
            <SectionHeading eyebrow={state.name} title={region} />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {state.districts
                .filter((d) => d.region === region)
                .map((d, i) => (
                  <Reveal key={d.slug} delay={(i % 3) * 80}>
                    <Link
                      href={districtPath(state.slug, d.slug)}
                      className="group flex h-full flex-col rounded-3xl border border-navy-900/10 bg-white p-7 transition hover:-translate-y-1 hover:border-brand-500/50 hover:shadow-xl"
                    >
                      <span className="flex items-center gap-2 text-sm font-semibold text-brand-600">
                        <MapPin className="h-4 w-4" /> {d.name}
                      </span>
                      <h3 className="mt-3 text-xl font-bold">IT &amp; Financial Services in {d.name}</h3>
                      <p className="mt-2 flex-1 text-sm text-navy-900/60">{d.industries.slice(0, 3).join(" · ")}</p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold">
                        View {d.name} page <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </Reveal>
                ))}
            </div>
          </div>
        </section>
      ))}

      <CTA />
    </>
  );
}
