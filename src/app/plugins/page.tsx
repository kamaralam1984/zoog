"use client";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const CATEGORIES = [
  { name: "Search & Discovery", emoji: "🔍", count: 24, desc: "Enhance search with AI ranking, filters, and custom indices" },
  { name: "Analytics & Insights", emoji: "📊", count: 18, desc: "Track usage, clicks, trends, and user behaviour" },
  { name: "Integrations", emoji: "🔌", count: 31, desc: "Connect Zoogel to Slack, Notion, Zapier, and 100+ tools" },
  { name: "AI & Automation", emoji: "🤖", count: 15, desc: "Add AI-powered workflows, summarisers, and agents" },
  { name: "Content & Media", emoji: "🎨", count: 22, desc: "Image processors, video tools, and content enhancers" },
  { name: "Security & Auth", emoji: "🔐", count: 9, desc: "SSO, 2FA, audit logs, and compliance add-ons" },
  { name: "Data & Export", emoji: "📦", count: 13, desc: "Export to CSV, PDF, Sheets, and custom data pipelines" },
  { name: "Notifications", emoji: "🔔", count: 11, desc: "Email, SMS, push, and webhook notification plugins" },
];

const FEATURED = [
  {
    name: "ZSearch Pro Ranker",
    author: "Zoogel Labs",
    category: "Search & Discovery",
    rating: 4.9,
    installs: "12K",
    desc: "AI-powered search ranking that learns from user clicks and boosts the most relevant results.",
    badge: "Official",
    badgeColor: "#1a73e8",
    free: true,
  },
  {
    name: "Slack Notifier",
    author: "IntegrateLab",
    category: "Integrations",
    rating: 4.7,
    installs: "8.4K",
    desc: "Send real-time Zoogel alerts, search summaries, and trend reports directly to your Slack channels.",
    badge: "Popular",
    badgeColor: "#34a853",
    free: true,
  },
  {
    name: "Analytics Dashboard Pro",
    author: "DataForge",
    category: "Analytics & Insights",
    rating: 4.8,
    installs: "6.1K",
    desc: "Advanced analytics with cohort analysis, funnel tracking, and AI-generated weekly insight reports.",
    badge: "Paid",
    badgeColor: "#f29900",
    free: false,
  },
  {
    name: "Golu AI Enhancer",
    author: "AIPlugin.io",
    category: "AI & Automation",
    rating: 4.6,
    installs: "9.2K",
    desc: "Supercharge Golu with custom knowledge bases, domain-specific responses, and voice persona control.",
    badge: "New",
    badgeColor: "#ea4335",
    free: false,
  },
  {
    name: "PDF Export Suite",
    author: "DocTools",
    category: "Data & Export",
    rating: 4.5,
    installs: "5.3K",
    desc: "Export ZDocs, ZSheets, and search results to beautifully formatted PDF reports with one click.",
    badge: "Popular",
    badgeColor: "#34a853",
    free: true,
  },
  {
    name: "Zapier Bridge",
    author: "AutomateHQ",
    category: "Integrations",
    rating: 4.8,
    installs: "11K",
    desc: "Connect Zoogel to 5,000+ apps via Zapier. Trigger workflows from searches, news alerts, and trend changes.",
    badge: "Official",
    badgeColor: "#1a73e8",
    free: true,
  },
];

const HOW_IT_WORKS = [
  { step: "01", title: "Browse the Marketplace", desc: "Explore 140+ plugins across 8 categories. Filter by free, paid, official, or community-built." },
  { step: "02", title: "Install with One Click", desc: "Connect your Zoogel account and install any plugin instantly. No code required for most integrations." },
  { step: "03", title: "Configure & Activate", desc: "Use the Plugin Settings panel to configure your plugin, set API keys, and activate it for your workspace." },
  { step: "04", title: "Build & Publish Your Own", desc: "Use Zoogel's Plugin SDK to build custom plugins. Submit to the marketplace and reach thousands of users." },
];

export default function PluginsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fa]">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-r from-[#1a0533] via-[#2d1b69] to-[#1a0533] py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-purple-900/50 border border-purple-700 text-purple-300 text-xs px-3 py-1 rounded-full mb-4">
            🔌 Plugin Ecosystem — Beta
          </div>
          <h1 className="text-4xl font-black text-white mb-4">
            Extend Zoogel with Plugins
          </h1>
          <p className="text-lg text-purple-200 max-w-2xl mx-auto mb-8">
            Discover, install, and build plugins that extend every Zoogel product. 140+ community and official plugins — search, analytics, integrations, AI, and more.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link href="/signin" className="px-6 py-3 bg-[#7B2FBE] text-white font-semibold rounded-full hover:bg-[#9C27B0] transition-colors">
              Browse All Plugins
            </Link>
            <Link href="/zdeveloper" className="px-6 py-3 bg-transparent text-purple-200 font-semibold rounded-full border border-purple-600 hover:border-purple-400 transition-colors">
              Build a Plugin →
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white border-b border-[#e8eaed] py-5">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: "Total Plugins", value: "140+", color: "#7B2FBE" },
            { label: "Active Installs", value: "85K+", color: "#1a73e8" },
            { label: "Plugin Developers", value: "320+", color: "#34a853" },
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
          <h2 className="text-xl font-bold text-[#202124] mb-5">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CATEGORIES.map(cat => (
              <div key={cat.name} className="bg-white rounded-2xl border border-[#e8eaed] p-4 hover:shadow-md hover:border-[#7B2FBE]/30 transition-all cursor-pointer group">
                <div className="text-2xl mb-2">{cat.emoji}</div>
                <p className="text-sm font-bold text-[#202124] group-hover:text-[#7B2FBE] transition-colors">{cat.name}</p>
                <p className="text-[10px] text-[#9aa0a6] mt-0.5">{cat.count} plugins</p>
                <p className="text-[10px] text-[#5f6368] mt-1 leading-relaxed">{cat.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Plugins */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-[#202124]">Featured Plugins</h2>
            <Link href="/signin" className="text-sm text-[#7B2FBE] hover:underline">View all 140+ →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURED.map(p => (
              <div key={p.name} className="bg-white rounded-2xl border border-[#e8eaed] p-5 hover:shadow-md transition-all flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-bold text-[#202124]">{p.name}</p>
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full font-bold text-white" style={{ background: p.badgeColor }}>{p.badge}</span>
                    </div>
                    <p className="text-[10px] text-[#9aa0a6]">by {p.author} · {p.category}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-bold text-[#202124]">★ {p.rating}</p>
                    <p className="text-[10px] text-[#9aa0a6]">{p.installs} installs</p>
                  </div>
                </div>
                <p className="text-xs text-[#5f6368] leading-relaxed flex-1">{p.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs font-medium" style={{ color: p.free ? "#34a853" : "#f29900" }}>
                    {p.free ? "Free" : "Paid"}
                  </span>
                  <Link href="/signin" className="px-3 py-1.5 bg-[#7B2FBE] text-white text-xs font-medium rounded-lg hover:bg-[#9C27B0] transition-colors">
                    Install
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-white rounded-2xl border border-[#e8eaed] p-8">
          <h2 className="text-xl font-bold text-[#202124] mb-6 text-center">How the Plugin Ecosystem Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map(h => (
              <div key={h.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-[#f3e5f5] flex items-center justify-center text-[#7B2FBE] font-black text-lg mx-auto mb-3">{h.step}</div>
                <p className="text-sm font-bold text-[#202124] mb-2">{h.title}</p>
                <p className="text-xs text-[#5f6368] leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Build CTA */}
        <section className="bg-gradient-to-r from-[#7B2FBE] to-[#4A148C] rounded-2xl p-8 text-white text-center">
          <h2 className="text-2xl font-black mb-3">Build Your Own Plugin</h2>
          <p className="text-purple-200 text-sm mb-6 max-w-xl mx-auto">
            Use Zoogel&apos;s Plugin SDK to build powerful extensions. Access 50+ hooks, UI components, and APIs. Publish to the marketplace and earn from every install.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link href="/zdeveloper" className="px-6 py-3 bg-white text-[#7B2FBE] font-bold rounded-full hover:bg-purple-50 transition-colors text-sm">
              Plugin SDK Docs →
            </Link>
            <Link href="/signin" className="px-6 py-3 bg-white/20 text-white font-semibold rounded-full hover:bg-white/30 transition-colors text-sm border border-white/30">
              Submit a Plugin
            </Link>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
