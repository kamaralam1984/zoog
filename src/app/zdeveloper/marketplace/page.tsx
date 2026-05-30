"use client";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const CATEGORIES = [
  { name: "APIs & Data", emoji: "⚡", count: 42, color: "#1a73e8" },
  { name: "UI Components", emoji: "🎨", count: 28, color: "#ea4335" },
  { name: "Starter Templates", emoji: "📐", count: 35, color: "#34a853" },
  { name: "Developer Tools", emoji: "🔧", count: 19, color: "#f29900" },
  { name: "AI Models & Agents", emoji: "🤖", count: 23, color: "#7B2FBE" },
  { name: "Datasets", emoji: "📦", count: 16, color: "#00838F" },
];

const LISTINGS = [
  {
    name: "India Business Dataset",
    seller: "DataMart India",
    category: "Datasets",
    price: "₹2,999",
    rating: 4.9,
    reviews: 214,
    desc: "50,000+ verified Indian business records with industry, location, revenue band, and contact data. Updated monthly.",
    tags: ["Business", "India", "CSV"],
    badge: "Bestseller",
    badgeColor: "#f29900",
  },
  {
    name: "ZSearch React SDK",
    seller: "Zoogel Labs",
    category: "UI Components",
    price: "Free",
    rating: 4.8,
    reviews: 389,
    desc: "Drop-in React components for ZSearch integration — autocomplete, results grid, knowledge panel, and pagination.",
    tags: ["React", "TypeScript", "Search"],
    badge: "Official",
    badgeColor: "#1a73e8",
  },
  {
    name: "Next.js + Zoogel Starter",
    seller: "Buildfast",
    category: "Starter Templates",
    price: "₹999",
    rating: 4.7,
    reviews: 156,
    desc: "Production-ready Next.js 15 template pre-wired with ZSearch, ZAuth, ZNews, and the full Zoogel API stack.",
    tags: ["Next.js", "Template", "Full-stack"],
    badge: "Popular",
    badgeColor: "#34a853",
  },
  {
    name: "AI News Classifier Agent",
    seller: "AgentForge",
    category: "AI Models & Agents",
    price: "₹1,499/mo",
    rating: 4.6,
    reviews: 98,
    desc: "Pre-trained agent that classifies, tags, and summarises news articles in real time using Golu AI and Claude.",
    tags: ["AI", "News", "NLP"],
    badge: "New",
    badgeColor: "#ea4335",
  },
  {
    name: "Indian Startup Data API",
    seller: "StartupBase",
    category: "APIs & Data",
    price: "₹4,999/mo",
    rating: 4.8,
    reviews: 73,
    desc: "Real-time API serving funding rounds, founder profiles, investor data, and growth signals for 10,000+ Indian startups.",
    tags: ["Startups", "Funding", "API"],
    badge: "Verified",
    badgeColor: "#7B2FBE",
  },
  {
    name: "Zoogel Maps Component",
    seller: "GeoUI Studio",
    category: "UI Components",
    price: "Free",
    rating: 4.5,
    reviews: 201,
    desc: "React component library for ZMaps integration — search map, location picker, route display, and OSM tile layer.",
    tags: ["Maps", "React", "OSM"],
    badge: "Official",
    badgeColor: "#1a73e8",
  },
];

const HOW_IT_WORKS_BUYER = [
  { icon: "🔍", title: "Search & Filter", desc: "Find APIs, datasets, templates, and tools by category, tech stack, pricing, or use case." },
  { icon: "🛒", title: "One-Click Purchase", desc: "Buy with UPI, card, or Zoogel Credits. Instant access after payment — no waiting for approval." },
  { icon: "🔑", title: "API Key or Download", desc: "Access purchased items via a secure API key or download link in your developer dashboard." },
  { icon: "⚡", title: "Integrate & Ship", desc: "Use SDKs, docs, and code samples to integrate in minutes. Our support team is always available." },
];

const HOW_IT_WORKS_SELLER = [
  { icon: "📝", title: "List Your Product", desc: "Submit your API, dataset, template, or tool using the seller portal. Review takes 48–72 hours." },
  { icon: "💰", title: "Set Your Price", desc: "Choose one-time, subscription, or usage-based pricing. Set free tiers to grow your user base." },
  { icon: "📈", title: "Grow & Earn", desc: "Reach thousands of active developers. Earn 80% of every sale with instant payouts to your bank account." },
  { icon: "🔄", title: "Update & Improve", desc: "Push updates, respond to reviews, and use marketplace analytics to improve your product." },
];

export default function DeveloperMarketplacePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fa]">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-r from-[#1a73e8] to-[#0d47a1] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-blue-900/50 border border-blue-600 text-blue-200 text-xs px-3 py-1 rounded-full mb-4">
              🛒 Developer Marketplace
            </div>
            <h1 className="text-4xl font-black text-white mb-4">Buy & Sell Developer Products</h1>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-8">
              The marketplace for Indian developers. Discover APIs, datasets, templates, UI components, and AI agents — or sell your own products to a growing developer community.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link href="/signin" className="px-6 py-3 bg-white text-[#1a73e8] font-bold rounded-full hover:bg-blue-50 transition-colors">
                Browse Products
              </Link>
              <Link href="/signin" className="px-6 py-3 bg-transparent text-white font-semibold rounded-full border-2 border-white/50 hover:border-white transition-colors">
                Become a Seller →
              </Link>
            </div>
          </div>

          {/* Search bar */}
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center bg-white rounded-2xl overflow-hidden shadow-lg">
              <input
                type="text"
                placeholder="Search APIs, datasets, templates..."
                className="flex-1 px-5 py-3.5 text-sm text-[#202124] outline-none"
                readOnly
              />
              <button className="px-5 py-3.5 bg-[#1a73e8] text-white text-sm font-medium hover:bg-[#1557b0] transition-colors">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white border-b border-[#e8eaed] py-5">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: "Products Listed", value: "163+", color: "#1a73e8" },
            { label: "Active Sellers", value: "48", color: "#34a853" },
            { label: "Developer Buyers", value: "5.2K+", color: "#ea4335" },
            { label: "Avg Rating", value: "4.7★", color: "#f29900" },
          ].map(s => (
            <div key={s.label}>
              <p className="text-2xl font-black" style={{ color: s.color }}>{s.value}</p>
              <p className="text-xs text-[#9aa0a6] mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 space-y-12">

        {/* Categories */}
        <section>
          <h2 className="text-xl font-bold text-[#202124] mb-5">Browse Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {CATEGORIES.map(cat => (
              <div key={cat.name} className="bg-white rounded-2xl border border-[#e8eaed] p-4 text-center hover:shadow-md transition-all cursor-pointer group">
                <div className="text-2xl mb-2">{cat.emoji}</div>
                <p className="text-xs font-bold text-[#202124] group-hover:text-[#1a73e8] transition-colors leading-tight">{cat.name}</p>
                <p className="text-[10px] text-[#9aa0a6] mt-1">{cat.count} items</p>
              </div>
            ))}
          </div>
        </section>

        {/* Listings */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-[#202124]">Featured Products</h2>
            <Link href="/signin" className="text-sm text-[#1a73e8] hover:underline">View all →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {LISTINGS.map(item => (
              <div key={item.name} className="bg-white rounded-2xl border border-[#e8eaed] p-5 hover:shadow-md transition-all flex flex-col">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-sm font-bold text-[#202124]">{item.name}</p>
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full font-bold text-white" style={{ background: item.badgeColor }}>{item.badge}</span>
                    </div>
                    <p className="text-[10px] text-[#9aa0a6]">by {item.seller} · {item.category}</p>
                  </div>
                </div>
                <p className="text-xs text-[#5f6368] leading-relaxed flex-1 mb-3">{item.desc}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {item.tags.map(t => (
                    <span key={t} className="text-[10px] bg-[#f1f3f4] text-[#5f6368] px-2 py-0.5 rounded-full">{t}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-[#202124]">{item.price}</p>
                    <p className="text-[10px] text-[#9aa0a6]">★ {item.rating} ({item.reviews} reviews)</p>
                  </div>
                  <Link href="/signin" className="px-3 py-1.5 bg-[#1a73e8] text-white text-xs font-medium rounded-lg hover:bg-[#1557b0] transition-colors">
                    {item.price === "Free" ? "Get Free" : "Buy Now"}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How it works — 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-white rounded-2xl border border-[#e8eaed] p-6">
            <h2 className="text-base font-bold text-[#202124] mb-5">For Buyers</h2>
            <div className="space-y-4">
              {HOW_IT_WORKS_BUYER.map(h => (
                <div key={h.title} className="flex items-start gap-3">
                  <div className="text-xl shrink-0">{h.icon}</div>
                  <div>
                    <p className="text-sm font-semibold text-[#202124]">{h.title}</p>
                    <p className="text-xs text-[#5f6368] mt-0.5 leading-relaxed">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/signin" className="mt-5 block text-center py-2.5 bg-[#1a73e8] text-white text-sm font-medium rounded-xl hover:bg-[#1557b0] transition-colors">
              Browse Products →
            </Link>
          </section>

          <section className="bg-gradient-to-br from-[#34a853] to-[#0d652d] rounded-2xl p-6 text-white">
            <h2 className="text-base font-bold mb-5">For Sellers</h2>
            <div className="space-y-4">
              {HOW_IT_WORKS_SELLER.map(h => (
                <div key={h.title} className="flex items-start gap-3">
                  <div className="text-xl shrink-0">{h.icon}</div>
                  <div>
                    <p className="text-sm font-semibold">{h.title}</p>
                    <p className="text-xs text-green-100 mt-0.5 leading-relaxed">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/signin" className="mt-5 block text-center py-2.5 bg-white text-[#34a853] text-sm font-bold rounded-xl hover:bg-green-50 transition-colors">
              Start Selling — 80% Revenue Share →
            </Link>
          </section>
        </div>

        {/* CTA */}
        <section className="bg-[#1a73e8] rounded-2xl p-8 text-white text-center">
          <h2 className="text-2xl font-black mb-2">Ready to Ship Faster?</h2>
          <p className="text-blue-100 text-sm mb-6 max-w-xl mx-auto">
            Stop building from scratch. Get APIs, datasets, and templates built by India&apos;s top developers — and go from idea to production in hours.
          </p>
          <Link href="/signin" className="inline-block px-8 py-3 bg-white text-[#1a73e8] font-bold rounded-full hover:bg-blue-50 transition-colors">
            Explore the Marketplace →
          </Link>
        </section>
      </div>

      <Footer />
    </div>
  );
}
