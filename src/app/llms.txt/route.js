// /llms.txt — a plain-text summary of the site for AI answer engines
// (ChatGPT, Perplexity, Claude, Gemini). See https://llmstxt.org
import { company, itServices } from "@/data/site";
import { districtPath, states } from "@/data/locations";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${company.name}`,
    "",
    `> ${company.description}`,
    "",
    `- Phone / WhatsApp: ${company.phone}`,
    `- Email: ${company.email}`,
    ...company.offices.map((o) => `- ${o.label}: ${o.lines.join(", ")}`),
    `- Hours: ${company.hours.map((h) => `${h.days} ${h.time}`).join("; ")}`,
    "",
    "## IT Services",
    ...itServices.map((s) => `- [${s.title}](${absoluteUrl(`/services/${s.slug}`)}): ${s.short}`),
    `- [WhatsApp Business API](${absoluteUrl("/whatsapp-business-api")}): Bulk broadcasts, chatbots and shared team inbox on WhatsApp.`,
    "",
    "## Financial & Share Market Services",
    `- [Financial Services](${absoluteUrl("/financial-services")}): Wealth management, mutual funds & SIP, insurance, tax and retirement planning.`,
    `- [Share Market](${absoluteUrl("/share-market")}): Demat accounts, equity research, IPO advisory and stock market training.`,
    "",
    ...states.flatMap((s) => [
      `## Areas Served — ${s.name}`,
      "",
      s.intro,
      "",
      ...s.districts.map(
        (d) =>
          `- [${company.name} in ${d.name}](${absoluteUrl(districtPath(s.slug, d.slug))}): IT, website, digital marketing and financial services in ${d.name} district (${d.towns.join(", ")}). Key local industries: ${d.industries.join(", ")}.`
      ),
      "",
    ]),
    "## Company",
    `- [About](${absoluteUrl("/about")})`,
    `- [Contact](${absoluteUrl("/contact")})`,
    `- [Insights / Blog](${absoluteUrl("/blog")})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
