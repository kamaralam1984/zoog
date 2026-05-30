import Link from "next/link";
import type { Metadata } from "next";
import { fetchLocationData, generateHashtags, nameToSlug, slugToName, truncate } from "@/lib/seo";

export const revalidate = 3600;

interface Props { params: Promise<{ city: string }> }

const CITY_CONFIG: Record<string, { emoji: string; state: string; desc: string }> = {
  "mumbai":    { emoji: "🌆", state: "Maharashtra", desc: "India's financial capital and startup hub" },
  "bangalore": { emoji: "🌿", state: "Karnataka", desc: "Silicon Valley of India — tech startup capital" },
  "delhi":     { emoji: "🏛️", state: "Delhi", desc: "India's national capital and business center" },
  "hyderabad": { emoji: "🏗️", state: "Telangana", desc: "India's pharma and IT city" },
  "pune":      { emoji: "🎓", state: "Maharashtra", desc: "Education and automotive hub" },
  "chennai":   { emoji: "🌊", state: "Tamil Nadu", desc: "Manufacturing and IT services hub" },
  "kolkata":   { emoji: "📚", state: "West Bengal", desc: "Cultural capital and trade hub of East India" },
  "ahmedabad": { emoji: "💎", state: "Gujarat", desc: "Textile and business hub of Gujarat" },
  "jaipur":    { emoji: "🏰", state: "Rajasthan", desc: "Pink City — tourism and handicraft hub" },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const name = slugToName(city);
  const config = CITY_CONFIG[city.toLowerCase()] || { emoji: "📍", state: "India", desc: `Explore businesses and startups in ${name}` };
  const desc = truncate(`Discover businesses, startups, jobs, and opportunities in ${name}, ${config.state}. ${config.desc}. Find local companies and career opportunities on Zoogel.`);

  return {
    title: `${name} Businesses, Startups & Jobs | Zoogel ${name} Directory`,
    description: desc,
    keywords: [`${name} business`, `${name} startup`, `${name} jobs`, `companies in ${name}`, `${name} tech`, `${name} India`, name].join(", "),
    alternates: { canonical: `/location/${city}` },
    openGraph: { title: `${name} — Zoogel Location`, description: desc, type: "website" },
    robots: { index: true, follow: true },
  };
}

export default async function LocationPage({ params }: Props) {
  const { city } = await params;
  const name = slugToName(city);
  const config = CITY_CONFIG[city.toLowerCase()] || { emoji: "📍", state: "India", desc: `Businesses and opportunities in ${name}` };
  const { businesses, jobs, startups } = await fetchLocationData(city);
  const hashtags = generateHashtags([name, name + "Business", name + "Jobs", name + "Startup", "India", config.state]);
  const total = businesses.length + jobs.length + startups.length;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "City",
    name,
    containedInPlace: { "@type": "Country", name: "India" },
    description: config.desc,
  };

  return (
    <div className="min-h-screen bg-[#f0fdfc]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Teal geographic header */}
      <div className="bg-gradient-to-r from-[#00838F] via-[#0097A7] to-[#00838F]">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <nav className="text-xs text-teal-100 mb-4 flex items-center gap-1">
            <Link href="/" className="hover:text-white">Zoogel</Link>
            <span>›</span>
            <Link href="/zmaps" className="hover:text-white">Locations</Link>
            <span>›</span>
            <span className="text-white">{name}</span>
          </nav>
          <div className="flex items-start gap-4">
            <div className="text-5xl">{config.emoji}</div>
            <div className="flex-1">
              <h1 className="text-3xl font-black text-white">{name}</h1>
              <p className="text-teal-100 text-sm mt-0.5">{config.state}, India</p>
              <p className="text-teal-200 text-sm mt-1">{config.desc}</p>
              <p className="text-teal-300 text-xs mt-1">{total} listings found</p>
            </div>
            <Link href={`/zmaps?q=${encodeURIComponent(name)}`}
              className="px-4 py-2 bg-white text-[#00838F] text-sm font-bold rounded-xl hover:bg-teal-50 transition-colors shrink-0">
              View on ZMaps →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            {hashtags.map(tag => (
              <Link key={tag} href={`/zsearch?q=${encodeURIComponent("#" + tag)}`}
                className="px-3 py-1 bg-white/20 text-white text-xs rounded-full hover:bg-white hover:text-[#00838F] transition-colors border border-white/30">
                #{tag}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-6 space-y-8">
        {/* Local businesses */}
        {businesses.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-[#202124] mb-3">🏢 Businesses in {name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {businesses.map((b: any) => (
                <Link key={b.id} href={`/business/${nameToSlug(b.name)}`}
                  className="bg-white rounded-2xl border border-teal-100 p-4 hover:shadow-md hover:border-[#00838F]/30 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#e0f7fa] flex items-center justify-center text-[#00838F] font-bold shrink-0">{b.name[0]}</div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#202124] truncate">{b.name}</p>
                      <p className="text-[11px] text-[#9aa0a6]">{b.industry}</p>
                      {b.rating && <p className="text-[11px] text-[#fbbc04]">★ {b.rating}</p>}
                    </div>
                  </div>
                  <p className="text-xs text-[#5f6368] mt-2 line-clamp-2">{b.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Jobs */}
        {jobs.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-[#202124]">💼 Jobs in {name}</h2>
              <Link href={`/zjobs?location=${encodeURIComponent(name)}`} className="text-xs text-[#00838F] hover:underline">View all →</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {jobs.map((j: any) => (
                <Link key={j.id} href={`/zjobs?location=${encodeURIComponent(name)}`}
                  className="bg-white rounded-2xl border border-teal-100 p-4 hover:shadow-md hover:border-[#00838F]/30 transition-all flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#e0f7fa] flex items-center justify-center text-2xl shrink-0">💼</div>
                  <div>
                    <p className="text-sm font-semibold text-[#202124]">{j.title || j.role}</p>
                    <p className="text-xs text-[#9aa0a6]">{j.company} · {j.type}</p>
                    {j.salary && <p className="text-xs text-[#34a853] font-medium mt-0.5">{j.salary}</p>}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Startups */}
        {startups.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-[#202124] mb-3">🚀 Startups in {name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {startups.map((s: any) => (
                <Link key={s.id} href={`/startup/${nameToSlug(s.name)}`}
                  className="bg-white rounded-2xl border border-teal-100 p-4 hover:shadow-md hover:border-orange-200 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#fff3e0] flex items-center justify-center text-[#FF6B00] font-bold shrink-0">{s.name[0]}</div>
                    <div>
                      <p className="text-sm font-semibold text-[#202124]">{s.name}</p>
                      <p className="text-[11px] text-[#9aa0a6]">{s.stage} · {s.funding}</p>
                    </div>
                  </div>
                  <p className="text-xs text-[#5f6368] mt-2 line-clamp-2">{s.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {total === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-3">{config.emoji}</div>
            <p className="text-[#202124] font-semibold mb-1">Exploring {name}</p>
            <p className="text-sm text-[#9aa0a6] mb-4">Search for businesses, jobs, and more in {name}</p>
            <Link href={`/zsearch?q=${encodeURIComponent(name)}`}
              className="px-5 py-2 bg-[#00838F] text-white text-sm font-medium rounded-xl hover:bg-[#006064]">
              Search in {name} →
            </Link>
          </div>
        )}

        {/* City Overview */}
        <section className="bg-white rounded-2xl border border-teal-100 p-6">
          <h2 className="text-lg font-bold text-[#202124] mb-3">{config.emoji} About {name}, {config.state}</h2>
          <p className="text-sm text-[#5f6368] leading-relaxed mb-3">
            {name} is {config.desc}. As one of India&apos;s major urban centres, {name} plays a significant role in the country&apos;s economic growth, serving as a hub for businesses, startups, technology companies, and a highly skilled workforce. The city attracts talent, investment, and innovation from across India and around the world.
          </p>
          <p className="text-sm text-[#5f6368] leading-relaxed mb-3">
            The business ecosystem in {name} is characterised by a diverse mix of industries — from traditional manufacturing and services to cutting-edge technology startups and research institutions. The city&apos;s strong educational infrastructure, including premier engineering colleges, management schools, and research universities, ensures a steady supply of skilled graduates entering the workforce each year.
          </p>
          <p className="text-sm text-[#5f6368] leading-relaxed">
            Zoogel&apos;s {name} directory aggregates local businesses, job listings, and startups to give you a comprehensive view of the opportunities available in this city. Whether you are looking to start a business, find a job, discover local companies, or invest in the regional economy, Zoogel provides the data and intelligence you need to navigate {name}&apos;s dynamic business landscape effectively.
          </p>
        </section>

        {/* Why Work / Invest Here */}
        <section className="bg-gradient-to-r from-[#e0f7fa] to-[#f8f9fa] rounded-2xl border border-teal-100 p-6">
          <h2 className="text-lg font-bold text-[#202124] mb-4">Why {name} is a Great Place for Business</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: "🏗️", title: "Infrastructure", desc: `${name} boasts world-class infrastructure including international airports, metro connectivity, tech parks, and modern co-working spaces that support business operations at scale.` },
              { icon: "🎓", title: "Talent Pool", desc: `Home to dozens of top engineering colleges, MBA schools, and research institutions, ${name} produces thousands of skilled graduates every year across technology, business, and creative fields.` },
              { icon: "💼", title: "Job Market", desc: `${name}'s job market is one of the most active in India, with strong demand across IT, finance, manufacturing, healthcare, e-commerce, and professional services sectors.` },
              { icon: "🚀", title: "Startup Ecosystem", desc: `${name} has cultivated a vibrant startup ecosystem with active angel investor networks, accelerators, incubators, and venture capital firms supporting early and growth-stage companies.` },
            ].map(item => (
              <div key={item.title} className="bg-white rounded-xl p-4 border border-teal-100">
                <div className="text-2xl mb-2">{item.icon}</div>
                <p className="text-sm font-semibold text-[#202124] mb-1">{item.title}</p>
                <p className="text-xs text-[#5f6368] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-2xl border border-teal-100 p-6">
          <h2 className="text-lg font-bold text-[#202124] mb-4">Frequently Asked Questions — {name}</h2>
          <div className="space-y-4">
            {[
              {
                q: `What industries are prominent in ${name}?`,
                a: `${name} is known for its strength in multiple industries. ${config.desc}. The city hosts a diverse range of companies from IT and technology, to finance, manufacturing, healthcare, education, and retail — making it one of India's most economically versatile cities.`,
              },
              {
                q: `Is ${name} a good city to start a business?`,
                a: `Yes — ${name} offers several advantages for entrepreneurs including access to skilled talent, strong infrastructure, a supportive startup ecosystem with active investors and accelerators, and a large local consumer market. The city's government also runs dedicated initiatives to support MSMEs and startups with subsidies, co-working spaces, and mentorship programmes.`,
              },
              {
                q: `What are the top companies based in ${name}?`,
                a: `${name} is home to several major Indian and multinational companies. Use the business directory above to explore top companies headquartered or operating in ${name}. Zoogel aggregates verified business data including ratings, industry, employee count, and contact information for companies across the city.`,
              },
              {
                q: `How do I find jobs in ${name} on Zoogel?`,
                a: `Browse the Jobs section above or visit Zoogel Jobs and filter by location to see all active job listings in ${name}. Zoogel aggregates real-time job postings from companies across the city, covering roles in technology, business, operations, creative, and more. You can filter by job type, salary, domain, and experience level.`,
              },
              {
                q: `Are there good investment opportunities in ${name}?`,
                a: `${name} offers diverse investment opportunities including early-stage startup funding, real estate, and equity in established businesses. The city&apos;s strong economic fundamentals, growing population, and government-backed infrastructure projects create a favourable investment climate. Explore Zoogel&apos;s startup directory to identify funded companies and emerging businesses in ${name}.`,
              },
            ].map(({ q, a }, i) => (
              <div key={i} className="border-b border-teal-50 last:border-0 pb-4 last:pb-0">
                <p className="text-sm font-semibold text-[#202124] mb-1.5">{q}</p>
                <p className="text-sm text-[#5f6368] leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Explore CTAs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: `Jobs in ${name}`, href: `/zjobs?location=${encodeURIComponent(name)}`, color: "#00838F", bg: "#e0f7fa" },
            { label: `${name} Startups`, href: `/zstartups?location=${encodeURIComponent(name)}`, color: "#FF6B00", bg: "#fff3e0" },
            { label: `Map of ${name}`, href: `/zmaps?q=${encodeURIComponent(name)}`, color: "#1a73e8", bg: "#e8f0fe" },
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
