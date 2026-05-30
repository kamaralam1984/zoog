import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fetchBusiness, fetchRelatedBusinesses, generateHashtags, nameToSlug, truncate } from "@/lib/seo";

export const revalidate = 3600;

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const b = await fetchBusiness(slug);
  if (!b) return { title: "Business Not Found — Zoogel" };

  const desc = truncate(`${b.name} is a ${b.industry} company based in ${b.location}. ${b.description} Rated ${b.rating}/5. Explore business profile, competitors, and insights on Zoogel.`);
  const keywords = [b.name, b.industry, b.location, "business", "company India", "business profile", b.industry + " company"];

  return {
    title: `${b.name} — ${b.industry} Company in ${b.location} | Zoogel Business`,
    description: desc,
    keywords: keywords.join(", "),
    alternates: { canonical: `/business/${slug}` },
    openGraph: {
      title: `${b.name} | ${b.industry} — Zoogel`,
      description: desc,
      type: "website",
      url: `/business/${slug}`,
      images: [{ url: "/zoogel-logo.png", width: 1024, height: 1024, alt: b.name }],
    },
    twitter: { card: "summary", title: `${b.name} — Business Profile`, description: desc },
    robots: { index: true, follow: true },
  };
}

export default async function BusinessPage({ params }: Props) {
  const { slug } = await params;
  const b = await fetchBusiness(slug);
  if (!b) notFound();

  const related = await fetchRelatedBusinesses(b.industry, b.id);
  const hashtags = generateHashtags([b.industry, b.location?.split(",")[0], "Business", "India", b.employees ? "Employer" : "", b.isVerified ? "Verified" : ""]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: b.name,
    description: b.description,
    url: b.website,
    telephone: b.phone,
    email: b.email,
    address: { "@type": "PostalAddress", addressLocality: b.location },
    foundingDate: b.founded?.toString(),
    numberOfEmployees: b.employees,
    aggregateRating: b.rating ? { "@type": "AggregateRating", ratingValue: b.rating, bestRating: "5" } : undefined,
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Header */}
      <div className="bg-white border-b border-[#e8eaed]">
        <div className="max-w-5xl mx-auto px-6 py-4">
          {/* Breadcrumb */}
          <nav className="text-xs text-[#9aa0a6] mb-3 flex items-center gap-1">
            <Link href="/" className="hover:text-[#1a73e8]">Zoogel</Link>
            <span>›</span>
            <Link href="/zbusiness" className="hover:text-[#1a73e8]">Business</Link>
            <span>›</span>
            <Link href={`/category/${nameToSlug(b.industry)}`} className="hover:text-[#1a73e8]">{b.industry}</Link>
            <span>›</span>
            <span className="text-[#202124]">{b.name}</span>
          </nav>

          <div className="flex items-start gap-4">
            {/* Logo placeholder */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1a73e8] to-[#0d47a1] flex items-center justify-center text-white text-2xl font-black shrink-0 shadow-md">
              {b.name[0]}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl font-bold text-[#202124]">{b.name}</h1>
                {b.isVerified && <span className="text-[10px] bg-[#e8f0fe] text-[#1a73e8] px-2 py-0.5 rounded-full font-medium border border-[#1a73e8]/20">✓ Verified</span>}
              </div>
              <div className="flex items-center gap-3 mt-1 flex-wrap">
                <span className="text-sm text-[#1a73e8] font-medium">{b.industry}</span>
                <span className="text-[#9aa0a6]">·</span>
                <span className="text-sm text-[#5f6368]">📍 {b.location}</span>
                {b.rating && <><span className="text-[#9aa0a6]">·</span><span className="text-sm text-[#fbbc04]">★ {b.rating}/5</span></>}
                {b.founded && <><span className="text-[#9aa0a6]">·</span><span className="text-xs text-[#9aa0a6]">Est. {b.founded}</span></>}
              </div>
            </div>
            {b.website && (
              <a href={b.website} target="_blank" rel="noopener noreferrer"
                className="px-4 py-2 bg-[#1a73e8] text-white text-sm font-medium rounded-xl hover:bg-[#1557b0] transition-colors shrink-0">
                Visit Website →
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-5">
          {/* About */}
          <section className="bg-white rounded-2xl border border-[#e8eaed] p-5">
            <h2 className="text-base font-bold text-[#202124] mb-3">About {b.name}</h2>
            <p className="text-sm text-[#5f6368] leading-relaxed">{b.description}</p>
            {b.employees && (
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { label: "Employees", value: b.employees, icon: "👥" },
                  { label: "Industry", value: b.industry, icon: "🏭" },
                  { label: "Founded", value: b.founded || "—", icon: "📅" },
                ].map(s => (
                  <div key={s.label} className="bg-[#f8f9fa] rounded-xl p-3 text-center">
                    <div className="text-lg mb-1">{s.icon}</div>
                    <p className="text-xs font-semibold text-[#202124]">{s.value}</p>
                    <p className="text-[10px] text-[#9aa0a6]">{s.label}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Contact */}
          {(b.email || b.phone || b.website) && (
            <section className="bg-white rounded-2xl border border-[#e8eaed] p-5">
              <h2 className="text-base font-bold text-[#202124] mb-3">Contact Information</h2>
              <div className="space-y-2">
                {b.website && <div className="flex items-center gap-2 text-sm"><span className="text-[#9aa0a6]">🌐</span><a href={b.website} className="text-[#1a73e8] hover:underline" target="_blank" rel="noopener noreferrer">{b.website}</a></div>}
                {b.email && <div className="flex items-center gap-2 text-sm"><span className="text-[#9aa0a6]">✉️</span><span className="text-[#202124]">{b.email}</span></div>}
                {b.phone && <div className="flex items-center gap-2 text-sm"><span className="text-[#9aa0a6]">📞</span><span className="text-[#202124]">{b.phone}</span></div>}
                {b.location && <div className="flex items-center gap-2 text-sm"><span className="text-[#9aa0a6]">📍</span><Link href={`/location/${nameToSlug(b.location.split(",")[0])}`} className="text-[#1a73e8] hover:underline">{b.location}</Link></div>}
              </div>
            </section>
          )}

          {/* Industry Insights */}
          <section className="bg-white rounded-2xl border border-[#e8eaed] p-5">
            <h2 className="text-base font-bold text-[#202124] mb-3">About the {b.industry} Industry in India</h2>
            <p className="text-sm text-[#5f6368] leading-relaxed mb-3">
              The {b.industry} sector is one of India&apos;s most dynamic and rapidly evolving industries. Companies like {b.name} play a crucial role in shaping the market landscape, driving innovation, and creating economic value. India&apos;s {b.industry} industry has seen consistent double-digit growth over the past decade, attracting both domestic and international investment worth billions of dollars annually.
            </p>
            <p className="text-sm text-[#5f6368] leading-relaxed">
              Businesses operating in the {b.industry} space contribute significantly to employment generation, technology adoption, and GDP growth. With a rapidly expanding middle class, increasing digital penetration across tier-2 and tier-3 cities, and progressive government policies under initiatives like Make in India and Digital India, the {b.industry} sector presents immense opportunities. {b.location?.split(",")[0]} remains one of the key hubs for {b.industry} activity, hosting some of the country&apos;s most innovative companies and attracting top talent from across the nation.
            </p>
          </section>

          {/* Why Explore */}
          <section className="bg-[#f8f9fa] rounded-2xl border border-[#e8eaed] p-5">
            <h2 className="text-base font-bold text-[#202124] mb-3">Why Explore {b.name} on Zoogel?</h2>
            <ul className="space-y-2.5">
              {[
                `Access verified business information about ${b.name} including contact details, location, and customer ratings all in one place.`,
                `Discover how ${b.name} compares to other ${b.industry} companies operating in ${b.location?.split(",")[0] || "India"} using Zoogel's competitor analysis tools.`,
                `Explore related businesses, industry peers, and potential partners in the ${b.industry} sector across India.`,
                `Find investment opportunities, partnership possibilities, and business contacts through Zoogel's business intelligence platform.`,
                `Get AI-powered insights about market trends, funding activity, and growth signals in the ${b.industry} industry updated in real time.`,
                `Use Zoogel's knowledge graph to understand how ${b.name} connects to other companies, people, and entities in the Indian business ecosystem.`,
              ].map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#5f6368]">
                  <span className="text-[#1a73e8] shrink-0 mt-0.5 font-bold">✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section className="bg-white rounded-2xl border border-[#e8eaed] p-5">
            <h2 className="text-base font-bold text-[#202124] mb-4">Frequently Asked Questions about {b.name}</h2>
            <div className="space-y-4">
              {[
                {
                  q: `What does ${b.name} do?`,
                  a: `${b.description || `${b.name} is a ${b.industry} company based in ${b.location}.`} The company provides professional services and innovative solutions tailored to the needs of its clients in the ${b.industry} sector, serving both enterprise and individual customers across India.`,
                },
                {
                  q: `Where is ${b.name} headquartered?`,
                  a: `${b.name} is headquartered in ${b.location}. ${b.location?.includes(",") ? "The company has a presence across multiple locations and serves clients pan-India." : "It operates as a key business entity in its local market while catering to a broader national clientele."}`,
                },
                {
                  q: `How can I contact ${b.name}?`,
                  a: `You can reach ${b.name} via ${b.email ? `email at ${b.email}` : "their official website"}${b.phone ? `, by phone at ${b.phone},` : ""} or through their official channels. ${b.website ? `Visit ${b.website} for the most up-to-date contact information and service details.` : "Use the contact details listed above to get in touch with their team."}`,
                },
                {
                  q: `When was ${b.name} founded?`,
                  a: b.founded ? `${b.name} was established in ${b.founded}, giving it over ${new Date().getFullYear() - Number(b.founded)} years of experience in the ${b.industry} industry. This longevity reflects the company's resilience, adaptability, and strong market reputation built over the years.` : `${b.name} is an established player in India's ${b.industry} industry with a strong track record and experienced management team driving its growth.`,
                },
                {
                  q: `How large is ${b.name} as a company?`,
                  a: b.employees ? `${b.name} currently employs approximately ${b.employees} professionals, classifying it as a ${parseInt(b.employees) > 1000 ? "large enterprise" : parseInt(b.employees) > 200 ? "mid-size company" : "growing small-to-medium enterprise"} in the ${b.industry} space. The company continues to grow its workforce as it expands its service offerings and geographic reach.` : `${b.name} is a growing company in the ${b.industry} sector with a dedicated team of professionals committed to delivering quality services and driving business results.`,
                },
              ].map(({ q, a }, i) => (
                <div key={i} className="border-b border-[#e8eaed] last:border-0 pb-4 last:pb-0">
                  <p className="text-sm font-semibold text-[#202124] mb-1.5">{q}</p>
                  <p className="text-sm text-[#5f6368] leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Zoogel Business Intelligence */}
          <section className="bg-gradient-to-r from-[#e8f0fe] to-[#f0f4ff] rounded-2xl border border-[#1a73e8]/10 p-5">
            <h2 className="text-base font-bold text-[#202124] mb-3">Discover More with Zoogel Business Intelligence</h2>
            <p className="text-sm text-[#5f6368] leading-relaxed mb-3">
              Zoogel&apos;s Business Intelligence platform aggregates real-time data from thousands of companies across India to deliver comprehensive market insights. For {b.industry} companies like {b.name}, Zoogel tracks market positioning, competitor activity, funding announcements, leadership changes, and growth signals — all updated continuously.
            </p>
            <p className="text-sm text-[#5f6368] leading-relaxed mb-4">
              India&apos;s {b.industry} industry is experiencing significant transformation driven by digital adoption, evolving consumer behaviour, regulatory reforms, and global investment flows. Zoogel helps you stay ahead by surfacing the right business intelligence at the right time — whether you are a founder, investor, researcher, or enterprise buyer looking for partners in the {b.industry} ecosystem.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Link href={`/zbusiness?industry=${encodeURIComponent(b.industry)}`}
                className="text-center py-2 bg-white border border-[#1a73e8]/20 rounded-xl text-xs font-medium text-[#1a73e8] hover:bg-[#e8f0fe] transition-colors">
                All {b.industry} Companies →
              </Link>
              <Link href={`/trends`}
                className="text-center py-2 bg-[#1a73e8] rounded-xl text-xs font-medium text-white hover:bg-[#1557b0] transition-colors">
                View Industry Trends →
              </Link>
            </div>
          </section>

          {/* Hashtags */}
          <section className="bg-white rounded-2xl border border-[#e8eaed] p-5">
            <h2 className="text-base font-bold text-[#202124] mb-3">Explore Related Topics</h2>
            <div className="flex flex-wrap gap-2">
              {hashtags.map(tag => (
                <Link key={tag} href={`/zsearch?q=${encodeURIComponent("#" + tag)}`}
                  className="px-3 py-1 bg-[#e8f0fe] text-[#1a73e8] text-xs rounded-full hover:bg-[#1a73e8] hover:text-white transition-colors font-medium">
                  #{tag}
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Quick info */}
          <div className="bg-gradient-to-br from-[#1a73e8] to-[#0d47a1] rounded-2xl p-5 text-white">
            <h3 className="text-sm font-bold mb-3">Quick Overview</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="opacity-75">Type</span><span className="font-medium">{b.industry}</span></div>
              {b.rating && <div className="flex justify-between"><span className="opacity-75">Rating</span><span className="font-medium">★ {b.rating}/5</span></div>}
              {b.employees && <div className="flex justify-between"><span className="opacity-75">Size</span><span className="font-medium">{b.employees}</span></div>}
              {b.founded && <div className="flex justify-between"><span className="opacity-75">Since</span><span className="font-medium">{b.founded}</span></div>}
            </div>
            <Link href={`/zsearch?q=${encodeURIComponent(b.name)}&type=business`}
              className="mt-4 block text-center py-2 bg-white/20 rounded-xl text-xs font-medium hover:bg-white/30 transition-colors">
              Search "{b.name}" →
            </Link>
          </div>

          {/* Related businesses */}
          {related.length > 0 && (
            <div className="bg-white rounded-2xl border border-[#e8eaed] p-5">
              <h3 className="text-sm font-bold text-[#202124] mb-3">Similar in {b.industry}</h3>
              <div className="space-y-2">
                {related.map((r: any) => (
                  <Link key={r.id} href={`/business/${nameToSlug(r.name)}`}
                    className="flex items-center gap-2 p-2 rounded-xl hover:bg-[#f8f9fa] transition-colors">
                    <div className="w-8 h-8 rounded-lg bg-[#e8f0fe] flex items-center justify-center text-[#1a73e8] font-bold text-sm">{r.name[0]}</div>
                    <div>
                      <p className="text-xs font-medium text-[#202124]">{r.name}</p>
                      <p className="text-[10px] text-[#9aa0a6]">{r.location}</p>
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
