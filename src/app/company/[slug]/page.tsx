import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fetchBusiness, fetchRelatedBusinesses, generateHashtags, nameToSlug, truncate } from "@/lib/seo";

export const revalidate = 3600;

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = await fetchBusiness(slug);
  if (!c) return { title: "Company Not Found — Zoogel" };

  const desc = truncate(`${c.name} is a ${c.industry} company based in ${c.location}. ${c.description} Rated ${c.rating}/5. Explore the full company profile, competitors, and insights on Zoogel.`);
  const keywords = [c.name, c.industry, c.location, "company India", "company profile", c.industry + " company", "Indian company", c.name + " India"].join(", ");

  return {
    title: `${c.name} — Company Profile | ${c.industry} | Zoogel`,
    description: desc,
    keywords,
    alternates: { canonical: `/company/${slug}` },
    openGraph: {
      title: `${c.name} | ${c.industry} Company — Zoogel`,
      description: desc,
      type: "website",
      url: `/company/${slug}`,
      images: [{ url: "/zoogel-logo.png", width: 1024, height: 1024, alt: c.name }],
    },
    twitter: { card: "summary", title: `${c.name} — Company Profile`, description: desc },
    robots: { index: true, follow: true },
  };
}

export default async function CompanyPage({ params }: Props) {
  const { slug } = await params;
  const c = await fetchBusiness(slug);
  if (!c) notFound();

  const related = await fetchRelatedBusinesses(c.industry, c.id);
  const hashtags = generateHashtags([c.industry, c.location?.split(",")[0], "Company", "India", "Business", c.name.split(" ")[0], c.isVerified ? "Verified" : ""]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: c.name,
    description: c.description,
    url: c.website,
    telephone: c.phone,
    email: c.email,
    address: { "@type": "PostalAddress", addressLocality: c.location },
    foundingDate: c.founded?.toString(),
    numberOfEmployees: c.employees,
    aggregateRating: c.rating ? { "@type": "AggregateRating", ratingValue: c.rating, bestRating: "5" } : undefined,
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Header */}
      <div className="bg-white border-b border-[#e8eaed]">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <nav className="text-xs text-[#9aa0a6] mb-3 flex items-center gap-1">
            <Link href="/" className="hover:text-[#1a73e8]">Zoogel</Link>
            <span>›</span>
            <Link href="/zbusiness" className="hover:text-[#1a73e8]">Companies</Link>
            <span>›</span>
            <Link href={`/category/${nameToSlug(c.industry)}`} className="hover:text-[#1a73e8]">{c.industry}</Link>
            <span>›</span>
            <span className="text-[#202124]">{c.name}</span>
          </nav>

          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#34a853] to-[#0d652d] flex items-center justify-center text-white text-2xl font-black shrink-0 shadow-md">
              {c.name[0]}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl font-bold text-[#202124]">{c.name}</h1>
                {c.isVerified && <span className="text-[10px] bg-[#e6f4ea] text-[#34a853] px-2 py-0.5 rounded-full font-medium border border-[#34a853]/20">✓ Verified</span>}
              </div>
              <div className="flex items-center gap-3 mt-1 flex-wrap">
                <span className="text-sm text-[#34a853] font-medium">{c.industry}</span>
                <span className="text-[#9aa0a6]">·</span>
                <span className="text-sm text-[#5f6368]">📍 {c.location}</span>
                {c.rating && <><span className="text-[#9aa0a6]">·</span><span className="text-sm text-[#fbbc04]">★ {c.rating}/5</span></>}
                {c.founded && <><span className="text-[#9aa0a6]">·</span><span className="text-xs text-[#9aa0a6]">Est. {c.founded}</span></>}
              </div>
            </div>
            {c.website && (
              <a href={c.website} target="_blank" rel="noopener noreferrer"
                className="px-4 py-2 bg-[#34a853] text-white text-sm font-medium rounded-xl hover:bg-[#2d8f47] transition-colors shrink-0">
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
            <h2 className="text-base font-bold text-[#202124] mb-3">About {c.name}</h2>
            <p className="text-sm text-[#5f6368] leading-relaxed">{c.description}</p>
            {c.employees && (
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { label: "Employees", value: c.employees, icon: "👥" },
                  { label: "Industry", value: c.industry, icon: "🏭" },
                  { label: "Founded", value: c.founded || "—", icon: "📅" },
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

          {/* Industry Context */}
          <section className="bg-white rounded-2xl border border-[#e8eaed] p-5">
            <h2 className="text-base font-bold text-[#202124] mb-3">The {c.industry} Industry in India</h2>
            <p className="text-sm text-[#5f6368] leading-relaxed mb-3">
              The {c.industry} sector is a cornerstone of India&apos;s economic growth story. Companies like {c.name} are at the heart of this transformation — building products and services that address real needs, creating employment, and contributing to the country&apos;s GDP. India&apos;s {c.industry} industry has consistently attracted significant foreign direct investment and continues to evolve with changing consumer behaviour, technological advancement, and supportive policy frameworks.
            </p>
            <p className="text-sm text-[#5f6368] leading-relaxed">
              {c.location?.split(",")[0]} is recognised as one of India&apos;s leading hubs for {c.industry} activity. The city offers a combination of world-class infrastructure, a highly educated talent pool, and a thriving business community that makes it an ideal base for companies operating in the {c.industry} space. Local networks of investors, mentors, and industry associations provide additional support for businesses looking to grow and scale.
            </p>
          </section>

          {/* Contact */}
          {(c.email || c.phone || c.website) && (
            <section className="bg-white rounded-2xl border border-[#e8eaed] p-5">
              <h2 className="text-base font-bold text-[#202124] mb-3">Contact {c.name}</h2>
              <div className="space-y-2">
                {c.website && <div className="flex items-center gap-2 text-sm"><span className="text-[#9aa0a6]">🌐</span><a href={c.website} className="text-[#1a73e8] hover:underline" target="_blank" rel="noopener noreferrer">{c.website}</a></div>}
                {c.email && <div className="flex items-center gap-2 text-sm"><span className="text-[#9aa0a6]">✉️</span><span className="text-[#202124]">{c.email}</span></div>}
                {c.phone && <div className="flex items-center gap-2 text-sm"><span className="text-[#9aa0a6]">📞</span><span className="text-[#202124]">{c.phone}</span></div>}
                {c.location && <div className="flex items-center gap-2 text-sm"><span className="text-[#9aa0a6]">📍</span><Link href={`/location/${nameToSlug(c.location.split(",")[0])}`} className="text-[#1a73e8] hover:underline">{c.location}</Link></div>}
              </div>
            </section>
          )}

          {/* Why Explore */}
          <section className="bg-[#f0fdf4] rounded-2xl border border-[#34a853]/20 p-5">
            <h2 className="text-base font-bold text-[#202124] mb-3">Why Research {c.name} on Zoogel?</h2>
            <ul className="space-y-2.5">
              {[
                `Access comprehensive company intelligence including contact details, employee count, rating, and industry classification.`,
                `Discover ${c.name}&apos;s competitors and peers operating in the ${c.industry} space across India.`,
                `Understand ${c.name}&apos;s market position within ${c.location?.split(",")[0] || "India"}&apos;s ${c.industry} ecosystem.`,
                `Use Zoogel&apos;s AI Business Analyzer to get insights, growth signals, and market intelligence about ${c.name}.`,
                `Find partnership, investment, and business development opportunities in the ${c.industry} sector.`,
                `Track industry trends, funding activity, and competitive landscape changes in real time.`,
              ].map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#5f6368]">
                  <span className="text-[#34a853] shrink-0 mt-0.5 font-bold">✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section className="bg-white rounded-2xl border border-[#e8eaed] p-5">
            <h2 className="text-base font-bold text-[#202124] mb-4">Frequently Asked Questions about {c.name}</h2>
            <div className="space-y-4">
              {[
                {
                  q: `What industry is ${c.name} in?`,
                  a: `${c.name} operates in the ${c.industry} sector. ${c.description || ""} The company is part of India's growing ${c.industry} ecosystem, contributing to innovation and economic development in the region.`,
                },
                {
                  q: `Where is ${c.name} located?`,
                  a: `${c.name} is based in ${c.location}. ${c.location?.includes(",") ? "The company serves clients across India and may have operations in multiple cities." : `${c.location?.split(",")[0]} is one of India's key commercial centres, providing excellent connectivity and access to a large talent pool.`}`,
                },
                {
                  q: `How can I get in touch with ${c.name}?`,
                  a: `You can contact ${c.name} via ${c.email ? `email at ${c.email}` : "their official website"}${c.phone ? ` or by calling ${c.phone}` : ""}. ${c.website ? `For the latest contact details and service information, visit their website at ${c.website}.` : "Use the contact information listed above to reach their team directly."}`,
                },
                {
                  q: `How old is ${c.name} as a company?`,
                  a: c.founded ? `${c.name} was founded in ${c.founded}, giving it approximately ${new Date().getFullYear() - Number(c.founded)} years of experience in the ${c.industry} sector. This history reflects the company&apos;s proven ability to adapt, grow, and remain competitive in a changing market.` : `${c.name} is an established company with a strong track record in the ${c.industry} sector, known for its professional services and customer commitment.`,
                },
                {
                  q: `Is ${c.name} a good company to work for?`,
                  a: `${c.name}${c.rating ? ` has a rating of ${c.rating}/5 on Zoogel` : " is listed on Zoogel"}${c.employees ? ` and employs approximately ${c.employees} people` : ""}. To learn more about working at ${c.name}, explore employee reviews, job listings, and company culture information on Zoogel Jobs and related platforms.`,
                },
              ].map(({ q, a }, i) => (
                <div key={i} className="border-b border-[#e8eaed] last:border-0 pb-4 last:pb-0">
                  <p className="text-sm font-semibold text-[#202124] mb-1.5">{q}</p>
                  <p className="text-sm text-[#5f6368] leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Hashtags */}
          <section className="bg-white rounded-2xl border border-[#e8eaed] p-5">
            <h2 className="text-base font-bold text-[#202124] mb-3">Explore Related Topics</h2>
            <div className="flex flex-wrap gap-2">
              {hashtags.map(tag => (
                <Link key={tag} href={`/zsearch?q=${encodeURIComponent("#" + tag)}`}
                  className="px-3 py-1 bg-[#e6f4ea] text-[#34a853] text-xs rounded-full hover:bg-[#34a853] hover:text-white transition-colors font-medium border border-[#34a853]/20">
                  #{tag}
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <div className="bg-gradient-to-br from-[#34a853] to-[#0d652d] rounded-2xl p-5 text-white">
            <h3 className="text-sm font-bold mb-3">Company Overview</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="opacity-75">Industry</span><span className="font-medium">{c.industry}</span></div>
              {c.rating && <div className="flex justify-between"><span className="opacity-75">Rating</span><span className="font-medium">★ {c.rating}/5</span></div>}
              {c.employees && <div className="flex justify-between"><span className="opacity-75">Team Size</span><span className="font-medium">{c.employees}</span></div>}
              {c.founded && <div className="flex justify-between"><span className="opacity-75">Since</span><span className="font-medium">{c.founded}</span></div>}
              {c.isVerified && <div className="flex justify-between"><span className="opacity-75">Status</span><span className="font-medium text-green-200">✓ Verified</span></div>}
            </div>
            <Link href={`/zsearch?q=${encodeURIComponent(c.name)}&type=business`}
              className="mt-4 block text-center py-2 bg-white/20 rounded-xl text-xs font-medium hover:bg-white/30 transition-colors">
              Search &quot;{c.name}&quot; →
            </Link>
          </div>

          {related.length > 0 && (
            <div className="bg-white rounded-2xl border border-[#e8eaed] p-5">
              <h3 className="text-sm font-bold text-[#202124] mb-3">Similar in {c.industry}</h3>
              <div className="space-y-2">
                {related.map((r: any) => (
                  <Link key={r.id} href={`/company/${nameToSlug(r.name)}`}
                    className="flex items-center gap-2 p-2 rounded-xl hover:bg-[#f8f9fa] transition-colors">
                    <div className="w-8 h-8 rounded-lg bg-[#e6f4ea] flex items-center justify-center text-[#34a853] font-bold text-sm">{r.name[0]}</div>
                    <div>
                      <p className="text-xs font-medium text-[#202124]">{r.name}</p>
                      <p className="text-[10px] text-[#9aa0a6]">{r.location}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white rounded-2xl border border-[#e8eaed] p-5">
            <h3 className="text-sm font-bold text-[#202124] mb-3">Explore More</h3>
            <div className="space-y-2">
              <Link href={`/category/${nameToSlug(c.industry)}`} className="flex items-center gap-2 p-2 rounded-xl hover:bg-[#f8f9fa] text-[#5f6368] text-xs">🏭 All {c.industry} Companies</Link>
              <Link href={`/location/${nameToSlug(c.location?.split(",")[0] || "")}`} className="flex items-center gap-2 p-2 rounded-xl hover:bg-[#f8f9fa] text-[#5f6368] text-xs">📍 Companies in {c.location?.split(",")[0]}</Link>
              <Link href="/zbusiness" className="flex items-center gap-2 p-2 rounded-xl hover:bg-[#f8f9fa] text-[#5f6368] text-xs">🏢 Company Directory</Link>
              <Link href="/zjobs" className="flex items-center gap-2 p-2 rounded-xl hover:bg-[#f8f9fa] text-[#5f6368] text-xs">💼 Jobs at {c.industry} Companies</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
