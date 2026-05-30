"use client";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const CATEGORIES = [
  { name: "Search & Discovery", emoji: "🔍", count: 4, color: "#1a73e8" },
  { name: "Productivity", emoji: "⚡", count: 3, color: "#34a853" },
  { name: "Business Intelligence", emoji: "📊", count: 5, color: "#f29900" },
  { name: "AI & Automation", emoji: "🤖", count: 6, color: "#7B2FBE" },
  { name: "News & Trends", emoji: "📰", count: 3, color: "#ea4335" },
  { name: "Maps & Local", emoji: "🗺️", count: 2, color: "#00838F" },
];

const FEATURED_APPS = [
  {
    name: "ZSearch",
    emoji: "🔍",
    category: "Search & Discovery",
    rating: 4.9,
    reviews: "12K",
    size: "Web App",
    color: "#1a73e8",
    bg: "#e8f0fe",
    desc: "Universal search across the web, businesses, software, news, jobs, research, and more — all in one interface.",
    tags: ["Web", "AI", "Universal"],
    href: "/zsearch",
    badge: "Core App",
  },
  {
    name: "Golu AI",
    emoji: "🤖",
    category: "AI & Automation",
    rating: 4.8,
    reviews: "8.4K",
    size: "Web App",
    color: "#7B2FBE",
    bg: "#f3e5f5",
    desc: "Your AI assistant. Chat, search, summarise, translate, write, and automate tasks — voice and text input supported.",
    tags: ["AI", "Chat", "Voice"],
    href: "/zai",
    badge: "AI Powered",
  },
  {
    name: "ZNews",
    emoji: "📰",
    category: "News & Trends",
    rating: 4.7,
    reviews: "6.1K",
    size: "Web App",
    color: "#ea4335",
    bg: "#fce8e6",
    desc: "Real-time news from 17+ RSS feeds across 8 categories — technology, business, startups, sports, science, and more.",
    tags: ["News", "RSS", "Real-time"],
    href: "/znews",
    badge: "Popular",
  },
  {
    name: "ZBusiness",
    emoji: "🏢",
    category: "Business Intelligence",
    rating: 4.8,
    reviews: "4.3K",
    size: "Web App",
    color: "#f29900",
    bg: "#fef7e0",
    desc: "Discover, analyse, and compare 20,000+ Indian businesses with ratings, competitor analysis, and growth insights.",
    tags: ["Business", "India", "Analytics"],
    href: "/zbusiness",
    badge: "India-First",
  },
  {
    name: "ZDocs",
    emoji: "📄",
    category: "Productivity",
    rating: 4.7,
    reviews: "5.2K",
    size: "Web App",
    color: "#34a853",
    bg: "#e6f4ea",
    desc: "Real-time collaborative documents with AI writing assistance, version history, and rich text formatting.",
    tags: ["Docs", "Collaboration", "AI"],
    href: "/zdocs",
    badge: "Collaboration",
  },
  {
    name: "ZMaps",
    emoji: "🗺️",
    category: "Maps & Local",
    rating: 4.6,
    reviews: "3.1K",
    size: "Web App",
    color: "#00838F",
    bg: "#e0f7fa",
    desc: "Local search, navigation, and business discovery on an OpenStreetMap-powered interactive map.",
    tags: ["Maps", "Local", "OSM"],
    href: "/zmaps",
    badge: "Free",
  },
  {
    name: "ZStartups",
    emoji: "🚀",
    category: "Business Intelligence",
    rating: 4.8,
    reviews: "3.8K",
    size: "Web App",
    color: "#FF6B00",
    bg: "#fff3e0",
    desc: "Explore India's startup ecosystem — funding rounds, sectors, team sizes, and investor activity in real time.",
    tags: ["Startups", "Funding", "India"],
    href: "/zstartups",
    badge: "India-First",
  },
  {
    name: "ZKnowledge",
    emoji: "🧠",
    category: "Search & Discovery",
    rating: 4.7,
    reviews: "2.9K",
    size: "Web App",
    color: "#1a73e8",
    bg: "#e8f0fe",
    desc: "Interactive knowledge graph explorer — visualise connections between companies, people, products, and locations.",
    tags: ["Graph", "Knowledge", "AI"],
    href: "/zknowledge",
    badge: "Unique",
  },
];

const ALL_PRODUCTS = [
  { name: "ZSearch", emoji: "🔍", href: "/zsearch", color: "#1a73e8" },
  { name: "ZMail", emoji: "✉️", href: "/zmail", color: "#ea4335" },
  { name: "ZMaps", emoji: "🗺️", href: "/zmaps", color: "#00838F" },
  { name: "ZDrive", emoji: "💾", href: "/zdrive", color: "#f29900" },
  { name: "ZDocs", emoji: "📄", href: "/zdocs", color: "#34a853" },
  { name: "ZSheets", emoji: "📊", href: "/zsheets", color: "#34a853" },
  { name: "ZSlides", emoji: "🎨", href: "/zslides", color: "#ea4335" },
  { name: "ZTube", emoji: "▶️", href: "/ztube", color: "#ea4335" },
  { name: "ZNews", emoji: "📰", href: "/znews", color: "#1a73e8" },
  { name: "ZBusiness", emoji: "🏢", href: "/zbusiness", color: "#f29900" },
  { name: "ZSoftware", emoji: "💻", href: "/zsoftware", color: "#7B2FBE" },
  { name: "ZStartups", emoji: "🚀", href: "/zstartups", color: "#FF6B00" },
  { name: "ZCreators", emoji: "👨‍💻", href: "/zcreators", color: "#E91E63" },
  { name: "ZJobs", emoji: "💼", href: "/zjobs", color: "#1a73e8" },
  { name: "ZMarket", emoji: "🛒", href: "/zmarket", color: "#34a853" },
  { name: "ZResearch", emoji: "🔬", href: "/zresearch", color: "#1a73e8" },
  { name: "ZKnowledge", emoji: "🧠", href: "/zknowledge", color: "#7B2FBE" },
  { name: "ZDeveloper", emoji: "⚡", href: "/zdeveloper", color: "#1a73e8" },
  { name: "ZAds", emoji: "📢", href: "/zads", color: "#f29900" },
  { name: "Golu AI", emoji: "🤖", href: "/zai", color: "#7B2FBE" },
];

export default function AppStorePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fa]">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-r from-[#202124] to-[#37474F] py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 text-xs px-3 py-1 rounded-full mb-4">
            📱 Zoogel App Store
          </div>
          <h1 className="text-4xl font-black text-white mb-4">
            All Zoogel Apps, One Place
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            20+ web apps, mobile apps, extensions, and AI tools — all from Zoogel. Find, install, and launch everything in seconds.
          </p>
          {/* Search */}
          <div className="max-w-xl mx-auto">
            <div className="flex items-center bg-white rounded-2xl overflow-hidden shadow-lg">
              <input type="text" placeholder="Search apps..." className="flex-1 px-5 py-3.5 text-sm text-[#202124] outline-none" readOnly />
              <button className="px-5 py-3.5 bg-[#1a73e8] text-white text-sm font-medium">Search</button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white border-b border-[#e8eaed] py-5">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: "Total Apps", value: "23", color: "#1a73e8" },
            { label: "Active Users", value: "180K+", color: "#34a853" },
            { label: "Avg Rating", value: "4.7★", color: "#f29900" },
            { label: "100% Free", value: "✓", color: "#ea4335" },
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
          <h2 className="text-xl font-bold text-[#202124] mb-5">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {CATEGORIES.map(c => (
              <div key={c.name} className="bg-white rounded-2xl border border-[#e8eaed] p-4 text-center hover:shadow-md transition-all cursor-pointer group">
                <div className="text-2xl mb-2">{c.emoji}</div>
                <p className="text-xs font-bold text-[#202124] group-hover:underline leading-tight">{c.name}</p>
                <p className="text-[10px] text-[#9aa0a6] mt-1">{c.count} apps</p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-[#202124]">Featured Apps</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURED_APPS.map(app => (
              <Link key={app.name} href={app.href}
                className="bg-white rounded-2xl border border-[#e8eaed] p-5 hover:shadow-md transition-all flex flex-col group">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ background: app.bg }}>
                    {app.emoji}
                  </div>
                  <span className="text-[9px] font-bold text-white px-1.5 py-0.5 rounded-full" style={{ background: app.color }}>{app.badge}</span>
                </div>
                <p className="text-sm font-bold text-[#202124] group-hover:text-[#1a73e8] transition-colors mb-0.5">{app.name}</p>
                <p className="text-[10px] text-[#9aa0a6] mb-2">{app.category} · ★ {app.rating} ({app.reviews})</p>
                <p className="text-xs text-[#5f6368] leading-relaxed flex-1 mb-3">{app.desc}</p>
                <div className="flex flex-wrap gap-1">
                  {app.tags.map(t => (
                    <span key={t} className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: app.bg, color: app.color }}>{t}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* All Apps Grid */}
        <section className="bg-white rounded-2xl border border-[#e8eaed] p-6">
          <h2 className="text-xl font-bold text-[#202124] mb-5">All Zoogel Apps</h2>
          <div className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-10 gap-3">
            {ALL_PRODUCTS.map(app => (
              <Link key={app.name} href={app.href} className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-[#f8f9fa] transition-all group">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl border border-[#e8eaed]" style={{ background: app.color + "15" }}>
                  {app.emoji}
                </div>
                <span className="text-[10px] text-[#5f6368] font-medium text-center group-hover:text-[#1a73e8] leading-tight">{app.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Download / Platform */}
        <section className="bg-gradient-to-r from-[#1a73e8] to-[#0d47a1] rounded-2xl p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-black mb-3">Available on Every Platform</h2>
              <p className="text-blue-100 text-sm mb-6 leading-relaxed">
                All Zoogel apps are web-first and work on any device with a browser. Download the mobile app or extension for the best experience.
              </p>
              <div className="space-y-3">
                <Link href="/mobile" className="flex items-center gap-3 bg-white/10 border border-white/20 rounded-xl px-4 py-3 hover:bg-white/20 transition-colors">
                  <span className="text-2xl">📱</span>
                  <div><p className="text-sm font-bold">Mobile App</p><p className="text-xs text-blue-200">iOS & Android — Coming Soon</p></div>
                </Link>
                <Link href="/extension" className="flex items-center gap-3 bg-white/10 border border-white/20 rounded-xl px-4 py-3 hover:bg-white/20 transition-colors">
                  <span className="text-2xl">🧩</span>
                  <div><p className="text-sm font-bold">Browser Extension</p><p className="text-xs text-blue-200">Chrome & Firefox — Free</p></div>
                </Link>
                <Link href="/plugins" className="flex items-center gap-3 bg-white/10 border border-white/20 rounded-xl px-4 py-3 hover:bg-white/20 transition-colors">
                  <span className="text-2xl">🔌</span>
                  <div><p className="text-sm font-bold">Plugin Ecosystem</p><p className="text-xs text-blue-200">140+ community plugins</p></div>
                </Link>
              </div>
            </div>
            <div className="text-center">
              <p className="text-5xl mb-4">🌐</p>
              <p className="text-lg font-bold mb-2">Works in Any Browser</p>
              <p className="text-blue-200 text-sm">Chrome, Firefox, Safari, Edge — no install needed for web apps. Just open and go.</p>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
