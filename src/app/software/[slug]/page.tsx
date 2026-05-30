import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fetchSoftware, generateHashtags, nameToSlug, truncate } from "@/lib/seo";

export const revalidate = 3600;

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = await fetchSoftware(slug);
  if (!s) return { title: "Software Not Found — Zoogel" };

  const desc = truncate(`${s.name} is a ${s.type} ${s.category} software. ${s.description} ${s.downloads ? s.downloads + " downloads." : ""} Rated ${s.rating}/5 on Zoogel Software Directory.`);
  const keywords = [s.name, s.category, s.type, "software", "app", "tool", "download", s.category + " software", "best " + s.category];

  return {
    title: `${s.name} — ${s.type} ${s.category} Software | Zoogel`,
    description: desc,
    keywords: keywords.join(", "),
    alternates: { canonical: `/software/${slug}` },
    openGraph: { title: `${s.name} | ${s.category}`, description: desc, type: "website", images: [{ url: "/zoogel-logo.png", alt: s.name }] },
    twitter: { card: "summary", title: `${s.name} — Software`, description: desc },
    robots: { index: true, follow: true },
  };
}

const PRICING_COLOR: Record<string, string> = {
  "Free": "bg-[#e6f4ea] text-[#34a853]",
  "Open Source": "bg-[#e8f0fe] text-[#1a73e8]",
  "Freemium": "bg-[#fef7e0] text-[#f29900]",
  "Paid": "bg-[#fce8e6] text-[#ea4335]",
};

export default async function SoftwarePage({ params }: Props) {
  const { slug } = await params;
  const s = await fetchSoftware(slug);
  if (!s) notFound();

  const hashtags = generateHashtags([s.category, s.type, "Software", "App", "Tool", s.name.split(" ")[0], "OpenSource"]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: s.name,
    description: s.description,
    url: s.website,
    applicationCategory: s.category,
    offers: s.type === "Free" || s.type === "Open Source" ? { "@type": "Offer", price: "0", priceCurrency: "USD" } : undefined,
    aggregateRating: s.rating ? { "@type": "AggregateRating", ratingValue: s.rating, bestRating: "5" } : undefined,
  };

  return (
    <div className="min-h-screen bg-[#0f0f1a]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Purple tech header */}
      <div className="bg-gradient-to-r from-[#1a0533] via-[#2d1b69] to-[#1a0533] border-b border-purple-900/30">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <nav className="text-xs text-purple-400 mb-4 flex items-center gap-1">
            <Link href="/" className="hover:text-purple-200">Zoogel</Link>
            <span>›</span>
            <Link href="/zsoftware" className="hover:text-purple-200">Software</Link>
            <span>›</span>
            <Link href={`/category/${nameToSlug(s.category)}`} className="hover:text-purple-200">{s.category}</Link>
            <span>›</span>
            <span className="text-purple-200">{s.name}</span>
          </nav>

          <div className="flex items-start gap-5">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#7B2FBE] to-[#4A148C] flex items-center justify-center text-white text-3xl font-black shadow-lg shadow-purple-900/50 shrink-0">
              {s.name[0]}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-3xl font-black text-white">{s.name}</h1>
                <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${PRICING_COLOR[s.type] || "bg-purple-900/50 text-purple-300"}`}>{s.type}</span>
                {s.isVerified && <span className="text-[10px] bg-purple-900/50 text-purple-300 px-2 py-0.5 rounded-full border border-purple-700">✓ Verified</span>}
              </div>
              <p className="text-purple-300 text-sm mt-1">{s.category}</p>
              <div className="flex items-center gap-3 mt-2 flex-wrap text-sm">
                {s.rating && <span className="text-yellow-400">★ {s.rating}/5</span>}
                {s.downloads && <><span className="text-purple-600">·</span><span className="text-purple-300">⬇ {s.downloads} downloads</span></>}
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              {s.website && (
                <a href={s.website} target="_blank" rel="noopener noreferrer"
                  className="px-4 py-2 bg-[#7B2FBE] text-white text-sm font-bold rounded-xl hover:bg-[#9C27B0] transition-colors">
                  Get {s.name} →
                </a>
              )}
              {s.github && (
                <a href={s.github} target="_blank" rel="noopener noreferrer"
                  className="px-4 py-2 bg-purple-900/50 border border-purple-700 text-purple-300 text-sm rounded-xl hover:bg-purple-900 transition-colors">
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          {/* Description */}
          <section className="bg-[#1a1a2e] border border-purple-900/30 rounded-2xl p-5">
            <h2 className="text-base font-bold text-white mb-3">About {s.name}</h2>
            <p className="text-purple-200 text-sm leading-relaxed">{s.description}</p>
          </section>

          {/* Stats */}
          <section className="grid grid-cols-3 gap-3">
            {[
              { label: "Category", value: s.category, icon: "📦" },
              { label: "Type", value: s.type, icon: "🏷️" },
              { label: "Rating", value: s.rating ? `★ ${s.rating}` : "N/A", icon: "⭐" },
            ].map(item => (
              <div key={item.label} className="bg-[#1a1a2e] border border-purple-900/30 rounded-2xl p-4 text-center">
                <div className="text-2xl mb-1">{item.icon}</div>
                <p className="text-sm font-bold text-white">{item.value}</p>
                <p className="text-[10px] text-purple-400">{item.label}</p>
              </div>
            ))}
          </section>

          {/* Category Overview */}
          <section className="bg-[#1a1a2e] border border-purple-900/30 rounded-2xl p-5">
            <h2 className="text-base font-bold text-white mb-3">About {s.category} Software</h2>
            <p className="text-purple-200 text-sm leading-relaxed mb-3">
              {s.category} software encompasses a broad range of tools and platforms designed to help individuals and organisations work more efficiently. {s.name} is part of a growing ecosystem of {s.category} solutions that are transforming how teams collaborate, build, analyse, and automate their workflows in the digital era.
            </p>
            <p className="text-purple-200 text-sm leading-relaxed">
              The global {s.category} software market has been growing rapidly, fueled by cloud adoption, remote work, and the increasing need for digital transformation across industries. Solutions like {s.name} — whether {s.type === "Free" || s.type === "Open Source" ? "free and open-source" : "commercial"} — are at the forefront of this shift, offering powerful capabilities that were once exclusive to large enterprises now accessible to teams of all sizes.
            </p>
          </section>

          {/* Key Features */}
          <section className="bg-[#1a1a2e] border border-purple-900/30 rounded-2xl p-5">
            <h2 className="text-base font-bold text-white mb-3">What to Look for in {s.category} Software</h2>
            <ul className="space-y-2.5">
              {[
                `Ease of use and intuitive interface — great ${s.category} software should be accessible to both technical and non-technical users.`,
                `Scalability — the ability to grow with your team from a few users to thousands without performance degradation.`,
                `Integration capabilities — ${s.category} tools should connect seamlessly with your existing stack, APIs, and third-party services.`,
                `Security and compliance — robust data encryption, access controls, and compliance with relevant regulations like GDPR and SOC 2.`,
                `Pricing model — whether ${s.type} or paid, the total cost of ownership should align with the value delivered to your organisation.`,
                `Active community and support — especially important for open-source tools, a strong community ensures longevity and continuous improvement.`,
              ].map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-purple-200">
                  <span className="text-purple-400 shrink-0 mt-0.5">◆</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* How to Choose */}
          <section className="bg-[#1a1a2e] border border-purple-900/30 rounded-2xl p-5">
            <h2 className="text-base font-bold text-white mb-3">How to Choose the Right {s.category} Tool</h2>
            <p className="text-purple-200 text-sm leading-relaxed mb-3">
              Choosing the right {s.category} software is a critical decision that can significantly impact your team&apos;s productivity, security, and overall costs. Before committing to any tool, it&apos;s important to evaluate your specific requirements — consider the size of your team, the complexity of your workflows, your technical infrastructure, and your budget constraints.
            </p>
            <p className="text-purple-200 text-sm leading-relaxed">
              We recommend starting with a free trial or the free tier (if available) to test the software in your actual work environment. Evaluate responsiveness of customer support, quality of documentation, and the health of the user community. Tools like {s.name} that are{s.isVerified ? " verified on Zoogel" : " listed on Zoogel"} have been reviewed for quality and reliability, giving you a trusted starting point for your evaluation.
            </p>
          </section>

          {/* FAQ */}
          <section className="bg-[#1a1a2e] border border-purple-900/30 rounded-2xl p-5">
            <h2 className="text-base font-bold text-white mb-4">Frequently Asked Questions about {s.name}</h2>
            <div className="space-y-4">
              {[
                {
                  q: `Is ${s.name} free to use?`,
                  a: `${s.name} is ${s.type === "Free" ? "completely free to use with no cost to individuals or teams." : s.type === "Open Source" ? "open-source software — free to use, modify, and distribute under its open-source license." : s.type === "Freemium" ? "available as a freemium product — the core features are free, with advanced features available under a paid subscription." : "a paid software product. Pricing details and plans are available on the official website."}`,
                },
                {
                  q: `What is ${s.name} used for?`,
                  a: `${s.name} is a ${s.category} software tool. ${s.description || `It provides solutions for teams and organisations looking for reliable ${s.category} capabilities.`} It is widely used by developers, product teams, and enterprises to streamline their ${s.category.toLowerCase()} workflows.`,
                },
                {
                  q: `How does ${s.name} compare to alternatives?`,
                  a: `${s.name} stands out in the ${s.category} space with its ${s.type} pricing model${s.rating ? ` and a strong user rating of ${s.rating}/5` : ""}. Use Zoogel&apos;s Software Directory to compare ${s.name} with other ${s.category} tools across features, pricing, downloads, and community activity.`,
                },
                {
                  q: `Where can I download or access ${s.name}?`,
                  a: `${s.website ? `You can access ${s.name} directly at ${s.website}.` : `Visit the official ${s.name} website to download or access the software.`} ${s.github ? `The source code is also available on GitHub at ${s.github} for developers who want to contribute or self-host.` : ""} ${s.downloads ? `It has already been downloaded over ${s.downloads} times, reflecting strong user adoption.` : ""}`,
                },
              ].map(({ q, a }, i) => (
                <div key={i} className="border-b border-purple-900/30 last:border-0 pb-4 last:pb-0">
                  <p className="text-sm font-semibold text-white mb-1.5">{q}</p>
                  <p className="text-sm text-purple-200 leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Hashtags */}
          <section className="bg-[#1a1a2e] border border-purple-900/30 rounded-2xl p-5">
            <h2 className="text-sm font-bold text-white mb-3">Tags & Topics</h2>
            <div className="flex flex-wrap gap-2">
              {hashtags.map(tag => (
                <Link key={tag} href={`/zsearch?q=${encodeURIComponent("#" + tag)}&type=software`}
                  className="px-3 py-1 bg-purple-900/50 border border-purple-700 text-purple-300 text-xs rounded-full hover:bg-[#7B2FBE] hover:text-white hover:border-[#7B2FBE] transition-colors">
                  #{tag}
                </Link>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-5">
          <div className="bg-gradient-to-br from-[#7B2FBE] to-[#4A148C] rounded-2xl p-5 text-white">
            <h3 className="text-sm font-bold mb-3">Software Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="opacity-75">Pricing</span><span className="font-bold">{s.type}</span></div>
              {s.downloads && <div className="flex justify-between"><span className="opacity-75">Downloads</span><span className="font-bold">{s.downloads}</span></div>}
              {s.rating && <div className="flex justify-between"><span className="opacity-75">Rating</span><span className="font-bold">★ {s.rating}/5</span></div>}
            </div>
            <Link href={`/zsearch?q=${encodeURIComponent(s.name)}&type=software`}
              className="mt-4 block text-center py-2 bg-white/20 rounded-xl text-xs font-medium hover:bg-white/30 transition-colors">
              Find Alternatives →
            </Link>
          </div>
          <div className="bg-[#1a1a2e] border border-purple-900/30 rounded-2xl p-5">
            <h3 className="text-sm font-bold text-white mb-3">Browse More</h3>
            <div className="space-y-2">
              <Link href={`/category/${nameToSlug(s.category)}`} className="flex items-center gap-2 p-2 rounded-xl hover:bg-purple-900/30 text-purple-300 text-xs">📦 All {s.category} software</Link>
              <Link href="/zsoftware" className="flex items-center gap-2 p-2 rounded-xl hover:bg-purple-900/30 text-purple-300 text-xs">💻 Software Directory</Link>
              <Link href={`/zsearch?q=best+${encodeURIComponent(s.category)}+software`} className="flex items-center gap-2 p-2 rounded-xl hover:bg-purple-900/30 text-purple-300 text-xs">🔍 Best {s.category} tools</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
