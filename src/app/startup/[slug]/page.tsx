import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fetchStartup, fetchRelatedStartups, generateHashtags, nameToSlug, truncate } from "@/lib/seo";

export const revalidate = 3600;

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = await fetchStartup(slug);
  if (!s) return { title: "Startup Not Found — Zoogel" };

  const desc = truncate(`${s.name} is a ${s.stage} startup in ${s.sector}, based in ${s.location}. ${s.description} Funding: ${s.funding}. Founded ${s.founded}. Discover on Zoogel Startups.`);
  const keywords = [s.name, s.sector, s.location?.split(",")[0], s.stage, "startup India", "funded startup", s.sector + " startup", "startup funding"];

  return {
    title: `${s.name} — ${s.stage} ${s.sector} Startup | Zoogel`,
    description: desc,
    keywords: keywords.join(", "),
    alternates: { canonical: `/startup/${slug}` },
    openGraph: { title: `${s.name} | ${s.sector} Startup`, description: desc, type: "website", images: [{ url: "/zoogel-logo.png", alt: s.name }] },
    twitter: { card: "summary", title: `${s.name} — Startup Profile`, description: desc },
    robots: { index: true, follow: true },
  };
}

const STAGE_COLOR: Record<string, { bg: string; text: string }> = {
  "Pre-Seed": { bg: "#fce8e6", text: "#ea4335" },
  "Seed": { bg: "#fef7e0", text: "#f29900" },
  "Series A": { bg: "#e8f0fe", text: "#1a73e8" },
  "Series B": { bg: "#e6f4ea", text: "#34a853" },
  "Series C": { bg: "#e8f0fe", text: "#9b59b6" },
  "Series D": { bg: "#fce8e6", text: "#e74c3c" },
  "IPO": { bg: "#fef7e0", text: "#FFD700" },
};

export default async function StartupPage({ params }: Props) {
  const { slug } = await params;
  const s = await fetchStartup(slug);
  if (!s) notFound();

  const related = await fetchRelatedStartups(s.sector, s.id);
  const hashtags = generateHashtags([s.sector, s.stage, s.location?.split(",")[0], "Startup", "Funding", "India", s.founded?.toString()]);
  const stageStyle = STAGE_COLOR[s.stage] || { bg: "#f8f9fa", text: "#5f6368" };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: s.name,
    description: s.description,
    url: s.website,
    foundingDate: s.founded?.toString(),
    numberOfEmployees: s.teamSize ? { "@type": "QuantitativeValue", value: s.teamSize } : undefined,
    address: { "@type": "PostalAddress", addressLocality: s.location },
  };

  return (
    <div className="min-h-screen bg-[#fff9f5]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Orange gradient header */}
      <div className="bg-gradient-to-r from-[#FF6B00] via-[#FF8F00] to-[#FF6B00]">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <nav className="text-xs text-orange-100 mb-4 flex items-center gap-1">
            <Link href="/" className="hover:text-white">Zoogel</Link>
            <span>›</span>
            <Link href="/zstartups" className="hover:text-white">Startups</Link>
            <span>›</span>
            <Link href={`/category/${nameToSlug(s.sector)}`} className="hover:text-white">{s.sector}</Link>
            <span>›</span>
            <span className="text-white">{s.name}</span>
          </nav>

          <div className="flex items-start gap-5">
            <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center text-white text-3xl font-black shadow-lg shrink-0">
              {s.name[0]}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-3xl font-black text-white">{s.name}</h1>
                <span className="text-xs px-2.5 py-1 rounded-full font-bold" style={{ background: stageStyle.bg, color: stageStyle.text }}>{s.stage}</span>
                {s.isVerified && <span className="text-[10px] bg-white/20 text-white px-2 py-0.5 rounded-full">✓ Verified</span>}
              </div>
              <p className="text-orange-100 text-sm mt-1">{s.sector} · 📍 {s.location}</p>
              <div className="flex items-center gap-3 mt-2 text-white text-sm font-bold">
                {s.funding && <span>💰 {s.funding}</span>}
                {s.founded && <><span className="opacity-50">·</span><span>Est. {s.founded}</span></>}
              </div>
            </div>
            {s.website && (
              <a href={s.website} target="_blank" rel="noopener noreferrer"
                className="px-4 py-2 bg-white text-[#FF6B00] text-sm font-bold rounded-xl hover:bg-orange-50 transition-colors shrink-0">
                Visit Site →
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <section className="bg-white rounded-2xl border border-orange-100 shadow-sm p-5">
            <h2 className="text-base font-bold text-[#202124] mb-3">About {s.name}</h2>
            <p className="text-sm text-[#5f6368] leading-relaxed">{s.description}</p>
          </section>

          {/* Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "Sector", value: s.sector, icon: "🏭", color: "#FF6B00" },
              { label: "Funding", value: s.funding || "Undisclosed", icon: "💰", color: "#34a853" },
              { label: "Team", value: s.teamSize ? `${s.teamSize}+ people` : "—", icon: "👥", color: "#1a73e8" },
              { label: "Founded", value: s.founded || "—", icon: "📅", color: "#fbbc04" },
            ].map(m => (
              <div key={m.label} className="bg-white rounded-2xl border border-orange-100 p-4 text-center shadow-sm">
                <div className="text-2xl mb-1">{m.icon}</div>
                <p className="text-sm font-bold text-[#202124] truncate">{m.value}</p>
                <p className="text-[10px] text-[#9aa0a6]">{m.label}</p>
              </div>
            ))}
          </div>

          {/* Sector Overview */}
          <section className="bg-white rounded-2xl border border-orange-100 shadow-sm p-5">
            <h2 className="text-base font-bold text-[#202124] mb-3">About the {s.sector} Startup Ecosystem</h2>
            <p className="text-sm text-[#5f6368] leading-relaxed mb-3">
              The {s.sector} sector is one of the fastest-growing verticals in India&apos;s startup ecosystem. Startups like {s.name} are disrupting traditional industries by leveraging technology, design thinking, and data-driven decision-making. India has emerged as the third-largest startup ecosystem globally, with the {s.sector} space attracting record venture capital and private equity investment year after year.
            </p>
            <p className="text-sm text-[#5f6368] leading-relaxed">
              {s.location?.split(",")[0]} has established itself as a key hub for {s.sector} innovation, home to a dense concentration of founders, engineers, investors, and accelerators. The city&apos;s robust infrastructure, talent pipeline from top engineering and management institutions, and a vibrant co-working culture make it an ideal launchpad for ambitious {s.sector} startups looking to scale across India and beyond.
            </p>
          </section>

          {/* Funding Stages Explained */}
          <section className="bg-[#fff8f5] rounded-2xl border border-orange-100 p-5">
            <h2 className="text-base font-bold text-[#202124] mb-3">Understanding {s.stage} Stage Startups</h2>
            <p className="text-sm text-[#5f6368] leading-relaxed mb-3">
              {s.name} is currently at the <strong>{s.stage}</strong> stage of its startup journey.{" "}
              {s.stage === "Pre-Seed" && "Pre-Seed startups are in the earliest phase — validating their idea, building an MVP, and assembling a founding team. Investment at this stage typically comes from founders, friends, family, and angel investors."}
              {s.stage === "Seed" && "Seed-stage startups have validated their product-market fit and are using early funding to accelerate user acquisition, hire key talent, and refine their product for scale."}
              {s.stage === "Series A" && "Series A startups have proven traction and are raising capital to scale their operations, expand their team, and enter new markets. This stage marks the transition from early-stage to growth-stage."}
              {s.stage === "Series B" && "Series B startups are scaling rapidly, expanding into new geographies, and building the operational infrastructure needed to support growth. Investors at this stage focus on unit economics and path to profitability."}
              {(s.stage === "Series C" || s.stage === "Series D") && `${s.stage} startups are late-stage, high-growth companies preparing for an IPO or strategic acquisition. They have proven business models and are optimizing for global scale and profitability.`}
              {s.stage === "IPO" && "This company has gone public and is listed on a stock exchange, providing liquidity to early investors and employees while accessing capital from public markets."}
            </p>
            <p className="text-sm text-[#5f6368] leading-relaxed">
              With a total funding of <strong>{s.funding || "undisclosed amount"}</strong>, {s.name} has attracted institutional backing that signals strong investor confidence in its business model and growth potential. Funded startups in the {s.sector} space typically use capital for product development, talent acquisition, marketing, and geographic expansion across India&apos;s diverse markets.
            </p>
          </section>

          {/* Why List on Zoogel */}
          <section className="bg-white rounded-2xl border border-orange-100 shadow-sm p-5">
            <h2 className="text-base font-bold text-[#202124] mb-3">Why Discover {s.name} on Zoogel Startups?</h2>
            <ul className="space-y-2.5">
              {[
                `Get real-time data on ${s.name}'s funding stage, team size, and growth metrics aggregated from public sources.`,
                `Compare ${s.name} with other ${s.sector} startups in India to understand its competitive positioning.`,
                `Find similar startups in the ${s.sector} space for investment research, partnership, or competitive benchmarking.`,
                `Access Zoogel's AI Startup Scorer — a 0-100 score evaluating team strength, market size, product quality, and traction.`,
                `Explore the ${s.sector} sector's funding trends, investor activity, and emerging players through Zoogel's Trend Engine.`,
                `Connect with the broader startup ecosystem through Zoogel's knowledge graph linking founders, investors, and companies.`,
              ].map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#5f6368]">
                  <span className="text-[#FF6B00] shrink-0 mt-0.5 font-bold">→</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section className="bg-white rounded-2xl border border-orange-100 shadow-sm p-5">
            <h2 className="text-base font-bold text-[#202124] mb-4">Frequently Asked Questions about {s.name}</h2>
            <div className="space-y-4">
              {[
                {
                  q: `What does ${s.name} do?`,
                  a: `${s.description || `${s.name} is a ${s.stage} startup in the ${s.sector} sector.`} The company is building innovative solutions that address key challenges in the ${s.sector} market, leveraging technology to deliver measurable impact for its customers and stakeholders.`,
                },
                {
                  q: `How much funding has ${s.name} raised?`,
                  a: s.funding ? `${s.name} has raised ${s.funding} in total funding across its financing rounds. This capital has been deployed to build product, hire talent, and expand its market presence across India's ${s.sector} sector.` : `${s.name}'s funding details are currently undisclosed. The company continues to grow through a combination of revenue and strategic investment.`,
                },
                {
                  q: `Who founded ${s.name}?`,
                  a: `${s.name} was founded ${s.founded ? `in ${s.founded}` : "by a team of experienced entrepreneurs"} with deep expertise in the ${s.sector} domain. The founding team brings a combination of technical capability and domain knowledge to tackle a significant market opportunity in India.`,
                },
                {
                  q: `Where is ${s.name} based?`,
                  a: `${s.name} is headquartered in ${s.location}, which is one of India's leading startup ecosystems. The company ${s.teamSize ? `has a team of ${s.teamSize}+ people` : "operates with a lean, high-performance team"} working to build scalable products for the Indian market and beyond.`,
                },
                {
                  q: `Is ${s.name} hiring?`,
                  a: `Growing startups like ${s.name} at the ${s.stage} stage are typically actively hiring across product, engineering, sales, and operations roles. Visit Zoogel Jobs or ${s.name}'s official website to explore current openings and career opportunities.`,
                },
              ].map(({ q, a }, i) => (
                <div key={i} className="border-b border-orange-50 last:border-0 pb-4 last:pb-0">
                  <p className="text-sm font-semibold text-[#202124] mb-1.5">{q}</p>
                  <p className="text-sm text-[#5f6368] leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Hashtags */}
          <section className="bg-white rounded-2xl border border-orange-100 shadow-sm p-5">
            <h2 className="text-sm font-bold text-[#202124] mb-3">Explore Topics</h2>
            <div className="flex flex-wrap gap-2">
              {hashtags.map(tag => (
                <Link key={tag} href={`/zsearch?q=${encodeURIComponent("#" + tag)}&type=startups`}
                  className="px-3 py-1 text-xs rounded-full border font-medium transition-colors"
                  style={{ background: "#fff3e0", color: "#FF6B00", borderColor: "#ffcc80" }}>
                  #{tag}
                </Link>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-5">
          <div className="bg-gradient-to-br from-[#FF6B00] to-[#e65c00] rounded-2xl p-5 text-white">
            <h3 className="text-sm font-bold mb-3">Startup Profile</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="opacity-75">Stage</span><span className="font-bold">{s.stage}</span></div>
              <div className="flex justify-between"><span className="opacity-75">Funding</span><span className="font-bold">{s.funding || "—"}</span></div>
              {s.teamSize && <div className="flex justify-between"><span className="opacity-75">Team</span><span className="font-bold">{s.teamSize}+</span></div>}
              {s.location && <div className="flex justify-between"><span className="opacity-75">HQ</span><span className="font-bold truncate ml-2">{s.location.split(",")[0]}</span></div>}
            </div>
            <Link href={`/zsearch?q=${encodeURIComponent(s.sector)}+startup`}
              className="mt-4 block text-center py-2 bg-white/20 rounded-xl text-xs font-medium hover:bg-white/30 transition-colors">
              Explore {s.sector} Startups →
            </Link>
          </div>

          {related.length > 0 && (
            <div className="bg-white rounded-2xl border border-orange-100 shadow-sm p-5">
              <h3 className="text-sm font-bold text-[#202124] mb-3">Similar Startups</h3>
              <div className="space-y-2">
                {related.map((r: any) => (
                  <Link key={r.id} href={`/startup/${nameToSlug(r.name)}`}
                    className="flex items-center gap-2 p-2 rounded-xl hover:bg-orange-50 transition-colors">
                    <div className="w-8 h-8 rounded-lg bg-[#fff3e0] flex items-center justify-center text-[#FF6B00] font-bold text-sm">{r.name[0]}</div>
                    <div>
                      <p className="text-xs font-medium text-[#202124]">{r.name}</p>
                      <p className="text-[10px] text-[#9aa0a6]">{r.stage} · {r.funding}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
