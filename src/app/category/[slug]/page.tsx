import Link from "next/link";
import type { Metadata } from "next";
import { fetchCategoryItems, generateHashtags, nameToSlug, slugToName, truncate } from "@/lib/seo";

export const revalidate = 3600;

interface Props { params: Promise<{ slug: string }> }

const CATEGORY_CONFIG: Record<string, { emoji: string; color: string; bg: string; desc: string }> = {
  "technology":     { emoji: "💻", color: "#1a73e8", bg: "#e8f0fe", desc: "Tech companies, software, and digital products" },
  "finance":        { emoji: "💰", color: "#34a853", bg: "#e6f4ea", desc: "Banks, fintech, and financial services" },
  "healthcare":     { emoji: "🏥", color: "#0097A7", bg: "#e0f7fa", desc: "Healthcare companies and medical innovations" },
  "education":      { emoji: "🎓", color: "#F9A825", bg: "#fff8e1", desc: "EdTech platforms and learning solutions" },
  "ecommerce":      { emoji: "🛒", color: "#FF6B00", bg: "#fff3e0", desc: "Online marketplaces and retail platforms" },
  "food":           { emoji: "🍕", color: "#ea4335", bg: "#fce8e6", desc: "Food tech, restaurants, and delivery services" },
  "travel":         { emoji: "✈️", color: "#00838F", bg: "#e0f7fa", desc: "Travel, hospitality, and tourism" },
  "real-estate":    { emoji: "🏠", color: "#795548", bg: "#efebe9", desc: "Property, real estate, and construction" },
  "logistics":      { emoji: "🚚", color: "#607D8B", bg: "#eceff1", desc: "Supply chain, logistics, and transportation" },
  "entertainment":  { emoji: "🎬", color: "#9C27B0", bg: "#f3e5f5", desc: "Media, entertainment, and content platforms" },
  "developer-tools":{ emoji: "⚙️", color: "#37474F", bg: "#eceff1", desc: "Developer tools, APIs, and infrastructure" },
  "quick-commerce": { emoji: "⚡", color: "#FF6B00", bg: "#fff3e0", desc: "Instant delivery and quick commerce" },
};

function getConfig(name: string) {
  const key = name.toLowerCase().replace(/\s+/g, "-");
  return CATEGORY_CONFIG[key] || { emoji: "📂", color: "#1a73e8", bg: "#e8f0fe", desc: `Discover ${name} companies, software, and startups` };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const name = slugToName(slug);
  const config = getConfig(name);
  const desc = truncate(`Explore the best ${name} companies, software, and startups on Zoogel. ${config.desc}. Find business profiles, reviews, and industry insights.`);

  return {
    title: `${name} Companies, Software & Startups | Zoogel ${name} Directory`,
    description: desc,
    keywords: [name, name + " companies", name + " startups", name + " software", name + " India", "best " + name, name + " directory"].join(", "),
    alternates: { canonical: `/category/${slug}` },
    openGraph: { title: `${name} — Zoogel Category`, description: desc, type: "website" },
    robots: { index: true, follow: true },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const name = slugToName(slug);
  const config = getConfig(name);
  const { businesses, software, startups } = await fetchCategoryItems(name);
  const hashtags = generateHashtags([name, name + "India", "Business", "Startup", "Innovation", "Directory"]);
  const total = businesses.length + software.length + startups.length;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${name} — Zoogel Directory`,
    description: config.desc,
    url: `/category/${slug}`,
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Colorful header */}
      <div className="bg-white border-b border-[#e8eaed]">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <nav className="text-xs text-[#9aa0a6] mb-3 flex items-center gap-1">
            <Link href="/" className="hover:text-[#1a73e8]">Zoogel</Link>
            <span>›</span>
            <Link href="/zbusiness" className="hover:text-[#1a73e8]">Directory</Link>
            <span>›</span>
            <span className="text-[#202124]">{name}</span>
          </nav>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl" style={{ background: config.bg }}>
              {config.emoji}
            </div>
            <div>
              <h1 className="text-3xl font-black text-[#202124]">{name}</h1>
              <p className="text-sm text-[#5f6368] mt-0.5">{config.desc}</p>
              <p className="text-xs text-[#9aa0a6] mt-1">{total} results found</p>
            </div>
          </div>

          {/* Hashtags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {hashtags.map(tag => (
              <Link key={tag} href={`/zsearch?q=${encodeURIComponent("#" + tag)}`}
                className="px-3 py-1 text-xs rounded-full font-medium transition-colors border"
                style={{ background: config.bg, color: config.color, borderColor: config.color + "40" }}>
                #{tag}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-6 space-y-8">
        {/* Businesses */}
        {businesses.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-[#202124]">🏢 {name} Companies</h2>
              <Link href={`/zbusiness?industry=${encodeURIComponent(name)}`} className="text-xs text-[#1a73e8] hover:underline">View all →</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {businesses.map((b: any) => (
                <Link key={b.id} href={`/business/${nameToSlug(b.name)}`}
                  className="bg-white rounded-2xl border border-[#e8eaed] p-4 hover:shadow-md hover:border-[#1a73e8]/30 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-base shrink-0" style={{ background: config.color }}>
                      {b.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#202124] truncate">{b.name}</p>
                      <p className="text-[11px] text-[#9aa0a6] truncate">{b.location}</p>
                      {b.rating && <p className="text-[11px] text-[#fbbc04]">★ {b.rating}</p>}
                    </div>
                  </div>
                  <p className="text-xs text-[#5f6368] mt-2 line-clamp-2 leading-relaxed">{b.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Software */}
        {software.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-[#202124]">💻 {name} Software</h2>
              <Link href={`/zsoftware?category=${encodeURIComponent(name)}`} className="text-xs text-[#1a73e8] hover:underline">View all →</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {software.map((s: any) => (
                <Link key={s.id} href={`/software/${nameToSlug(s.name)}`}
                  className="bg-white rounded-2xl border border-[#e8eaed] p-4 hover:shadow-md hover:border-purple-300 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#f3e5f5] flex items-center justify-center text-purple-600 font-bold text-base shrink-0">
                      {s.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#202124] truncate">{s.name}</p>
                      <p className="text-[11px] text-[#9aa0a6]">{s.type}</p>
                      {s.rating && <p className="text-[11px] text-[#fbbc04]">★ {s.rating}</p>}
                    </div>
                  </div>
                  <p className="text-xs text-[#5f6368] mt-2 line-clamp-2 leading-relaxed">{s.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Startups */}
        {startups.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-[#202124]">🚀 {name} Startups</h2>
              <Link href={`/zstartups?sector=${encodeURIComponent(name)}`} className="text-xs text-[#1a73e8] hover:underline">View all →</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {startups.map((s: any) => (
                <Link key={s.id} href={`/startup/${nameToSlug(s.name)}`}
                  className="bg-white rounded-2xl border border-[#e8eaed] p-4 hover:shadow-md hover:border-orange-300 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#fff3e0] flex items-center justify-center text-[#FF6B00] font-bold text-base shrink-0">
                      {s.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#202124] truncate">{s.name}</p>
                      <p className="text-[11px] text-[#9aa0a6]">{s.stage} · {s.funding}</p>
                    </div>
                  </div>
                  <p className="text-xs text-[#5f6368] mt-2 line-clamp-2 leading-relaxed">{s.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {total === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-3">{config.emoji}</div>
            <p className="text-[#202124] font-semibold mb-1">No results for &quot;{name}&quot; yet</p>
            <p className="text-sm text-[#9aa0a6] mb-4">Try searching or explore related categories</p>
            <Link href={`/zsearch?q=${encodeURIComponent(name)}`}
              className="px-5 py-2 bg-[#1a73e8] text-white text-sm font-medium rounded-xl hover:bg-[#1557b0]">
              Search &quot;{name}&quot; →
            </Link>
          </div>
        )}

        {/* Category Deep Dive */}
        <section className="bg-white rounded-2xl border border-[#e8eaed] p-6">
          <h2 className="text-lg font-bold text-[#202124] mb-3">{config.emoji} About the {name} Sector in India</h2>
          <p className="text-sm text-[#5f6368] leading-relaxed mb-3">
            {config.desc}. India&apos;s {name} sector has emerged as one of the most dynamic and investment-attracting verticals in the country&apos;s rapidly growing digital economy. With a massive consumer base, increasing internet penetration, and a young, tech-savvy population, the {name} industry is experiencing unprecedented growth fueled by both domestic demand and global capital.
          </p>
          <p className="text-sm text-[#5f6368] leading-relaxed mb-3">
            From bootstrapped startups to well-funded unicorns, companies operating in the {name} space are reimagining how businesses and consumers interact with technology. India&apos;s government initiatives — including Digital India, Startup India, and various sector-specific policies — have created a fertile environment for {name} innovation, reducing regulatory barriers and providing access to capital, infrastructure, and talent.
          </p>
          <p className="text-sm text-[#5f6368] leading-relaxed">
            Zoogel&apos;s {name} directory aggregates data from businesses, startups, and software tools across this sector, giving you a comprehensive view of the competitive landscape. Whether you are an investor evaluating opportunities, a founder benchmarking competitors, a recruiter sourcing talent, or a consumer researching products — Zoogel provides the intelligence you need to make informed decisions in the {name} space.
          </p>
        </section>

        {/* Market Trends */}
        <section className="bg-gradient-to-r from-[#e8f0fe] to-[#f8f9fa] rounded-2xl border border-[#1a73e8]/10 p-6">
          <h2 className="text-lg font-bold text-[#202124] mb-3">Key Trends in the {name} Industry</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: "📈", title: "Rapid Digital Adoption", desc: `The ${name} sector is seeing accelerated digital transformation as businesses and consumers increasingly prefer online-first solutions.` },
              { icon: "💰", title: "Strong Investment Activity", desc: `Investor interest in ${name} companies remains robust, with VC and PE funds actively deploying capital into high-growth opportunities.` },
              { icon: "🌍", title: "Global Expansion", desc: `Indian ${name} companies are increasingly expanding beyond domestic markets, building products and services for global audiences.` },
              { icon: "🤖", title: "AI & Automation Integration", desc: `Artificial intelligence, machine learning, and automation are reshaping how ${name} businesses operate and deliver value to customers.` },
            ].map(t => (
              <div key={t.title} className="bg-white rounded-xl p-4 border border-[#e8eaed]">
                <div className="text-2xl mb-2">{t.icon}</div>
                <p className="text-sm font-semibold text-[#202124] mb-1">{t.title}</p>
                <p className="text-xs text-[#5f6368] leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-2xl border border-[#e8eaed] p-6">
          <h2 className="text-lg font-bold text-[#202124] mb-4">Frequently Asked Questions — {name}</h2>
          <div className="space-y-4">
            {[
              {
                q: `What is the ${name} industry in India?`,
                a: `The ${name} industry in India encompasses all businesses, startups, and software tools operating in the ${name} space. ${config.desc}. It includes a mix of traditional companies adopting digital tools and native digital businesses built for the internet era.`,
              },
              {
                q: `How do I find the best ${name} companies on Zoogel?`,
                a: `Use Zoogel's directory above to browse top ${name} companies, startups, and software. You can filter by location, funding stage, ratings, and more. Zoogel's AI-powered search also lets you find specific types of ${name} businesses using natural language queries.`,
              },
              {
                q: `Are there investment opportunities in the ${name} sector?`,
                a: `Yes — India's ${name} sector offers diverse investment opportunities ranging from early-stage startups seeking seed funding to mature companies with established revenue and strong unit economics. Zoogel's Business Intelligence dashboard provides data on funding activity, growth signals, and company performance metrics to help investors evaluate opportunities.`,
              },
              {
                q: `How can I add my ${name} company to Zoogel?`,
                a: `You can list your ${name} business on Zoogel by visiting ZBusiness and submitting your company details. Zoogel also automatically discovers and indexes publicly available business data, so your company may already be discoverable. Verified listings get enhanced visibility and access to Zoogel's analytics dashboard.`,
              },
              {
                q: `What makes Zoogel's ${name} directory different?`,
                a: `Unlike static business directories, Zoogel's ${name} directory is powered by real-time data aggregation, AI-driven categorisation, and a knowledge graph that connects companies, people, products, and locations. This gives you a richer, more accurate picture of the ${name} landscape compared to traditional yellow-pages-style directories.`,
              },
            ].map(({ q, a }, i) => (
              <div key={i} className="border-b border-[#e8eaed] last:border-0 pb-4 last:pb-0">
                <p className="text-sm font-semibold text-[#202124] mb-1.5">{q}</p>
                <p className="text-sm text-[#5f6368] leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Explore CTA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: `Search ${name} Businesses`, href: `/zsearch?q=${encodeURIComponent(name)}&type=business`, color: "#1a73e8", bg: "#e8f0fe" },
            { label: `${name} Trends`, href: `/trends`, color: "#34a853", bg: "#e6f4ea" },
            { label: `${name} Jobs`, href: `/zjobs?domain=${encodeURIComponent(name)}`, color: "#FF6B00", bg: "#fff3e0" },
          ].map(cta => (
            <Link key={cta.label} href={cta.href}
              className="block text-center py-3 px-4 rounded-2xl border text-sm font-semibold transition-all hover:shadow-md"
              style={{ background: cta.bg, color: cta.color, borderColor: cta.color + "30" }}>
              {cta.label} →
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
