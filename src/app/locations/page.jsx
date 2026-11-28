import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { districtPath, states } from "@/data/locations";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Areas We Serve – Delhi NCR & Haryana",
  description:
    "Website development, apps, SEO, ERP software and financial planning for businesses and investors across Delhi NCR and all 22 districts of Haryana.",
  path: "/locations",
  keywords: ["IT company near me", "website development near me", "IT services Haryana districts"],
});

export default function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Areas We Serve"
        title="IT & financial services areas we serve —"
        highlight="find your district."
        text="From our offices in Delhi and Kurukshetra we work with businesses and investors across North India. Find your district below."
        crumbs={[{ label: "Locations" }]}
      />
      {states.map((state) => (
        <section key={state.slug} className="section">
          <div className="container-x">
            <SectionHeading eyebrow={`${state.districts.length} districts`} title={state.name} text={state.intro} />
            <Reveal className="mt-10 flex flex-wrap justify-center gap-3">
              {state.districts.map((d) => (
                <Link
                  key={d.slug}
                  href={districtPath(state.slug, d.slug)}
                  className="rounded-full border border-navy-900/15 px-5 py-2.5 text-sm font-semibold transition hover:border-brand-500 hover:bg-brand-50 hover:text-brand-600"
                >
                  {d.name}
                </Link>
              ))}
            </Reveal>
            <div className="mt-10 text-center">
              <Link href={`/locations/${state.slug}`} className="btn-primary px-8 py-4">
                Explore {state.name} <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>
      ))}
      <CTA />
    </>
  );
}
