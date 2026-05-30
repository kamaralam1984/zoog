"use client";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const PLANS = [
  {
    name: "Free",
    price: "₹0",
    period: "/month",
    color: "#5f6368",
    bg: "#f8f9fa",
    border: "#e8eaed",
    cta: "Get Started Free",
    ctaStyle: "border border-[#dadce0] text-[#202124] hover:bg-[#f8f9fa]",
    features: [
      "1,000 API calls/day",
      "ZSearch API (web results)",
      "ZBusiness API (basic)",
      "ZNews API (headlines)",
      "Standard rate limiting",
      "Community support",
      "JSON responses",
    ],
    limits: ["No SLA", "Shared infrastructure"],
  },
  {
    name: "Starter",
    price: "₹2,999",
    period: "/month",
    color: "#1a73e8",
    bg: "#e8f0fe",
    border: "#1a73e8",
    cta: "Start Free Trial",
    ctaStyle: "bg-[#1a73e8] text-white hover:bg-[#1557b0]",
    badge: "Most Popular",
    features: [
      "25,000 API calls/day",
      "All 12 Zoogel APIs",
      "ZKnowledge Graph API",
      "ZTrends & Analytics API",
      "Webhooks (10 endpoints)",
      "Email support (24hr SLA)",
      "JSON + XML responses",
      "API key management dashboard",
    ],
    limits: ["99.5% uptime SLA"],
  },
  {
    name: "Pro",
    price: "₹9,999",
    period: "/month",
    color: "#34a853",
    bg: "#e6f4ea",
    border: "#34a853",
    cta: "Start Free Trial",
    ctaStyle: "bg-[#34a853] text-white hover:bg-[#2d8f47]",
    features: [
      "200,000 API calls/day",
      "All Starter features",
      "ZAI API (chat, summarise, rank)",
      "Real-time WebSocket streams",
      "Webhooks (unlimited)",
      "Priority support (4hr SLA)",
      "Custom rate limits",
      "Usage analytics dashboard",
      "GraphQL endpoint",
    ],
    limits: ["99.9% uptime SLA", "Dedicated IP range"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    color: "#202124",
    bg: "#202124",
    border: "#202124",
    cta: "Contact Sales",
    ctaStyle: "bg-white text-[#202124] hover:bg-gray-100 font-bold",
    textColor: "text-white",
    subColor: "text-gray-300",
    features: [
      "Unlimited API calls",
      "All Pro features",
      "Dedicated infrastructure",
      "On-premise deployment option",
      "Custom SLAs (up to 99.99%)",
      "Dedicated account manager",
      "SLA-backed support (1hr)",
      "SOC 2 Type II compliance",
      "Custom data retention",
      "VAPT security reports",
    ],
    limits: [],
  },
];

const APIS = [
  { name: "ZSearch API", emoji: "🔍", endpoints: 12, desc: "Web, business, software, news, image, video, and code search results" },
  { name: "ZBusiness API", emoji: "🏢", endpoints: 8, desc: "Business profiles, competitor analysis, rankings, and industry analytics" },
  { name: "ZNews API", emoji: "📰", endpoints: 6, desc: "News aggregation, category filtering, trending topics, and RSS feeds" },
  { name: "ZKnowledge API", emoji: "🧠", endpoints: 10, desc: "Knowledge graph queries, entity extraction, and Wikipedia integration" },
  { name: "ZTrends API", emoji: "📈", endpoints: 5, desc: "Real-time trending topics, historical trends, and GDELT integration" },
  { name: "ZDirectory API", emoji: "📂", endpoints: 15, desc: "Full directory search across businesses, startups, software, and creators" },
  { name: "ZMaps API", emoji: "🗺️", endpoints: 7, desc: "Location search, geocoding, and reverse geocoding via Nominatim OSM" },
  { name: "ZJobs API", emoji: "💼", endpoints: 6, desc: "Live job listings with filters for location, domain, type, and salary" },
  { name: "ZStartups API", emoji: "🚀", endpoints: 8, desc: "Startup profiles, funding data, sector classification, and stage filters" },
  { name: "ZCreators API", emoji: "👨‍💻", endpoints: 5, desc: "Developer discovery, GitHub activity, and trending repos by language" },
  { name: "ZAI API", emoji: "🤖", endpoints: 9, desc: "AI chat, search ranking, summarisation, translation, and prediction" },
  { name: "ZWeather API", emoji: "🌤️", endpoints: 4, desc: "Real-time and forecast weather data via Open-Meteo integration" },
];

const WHY_ZOOGEL = [
  { icon: "⚡", title: "Sub-100ms P99 Latency", desc: "APIs served from edge nodes across India for ultra-low latency for domestic use cases." },
  { icon: "🇮🇳", title: "India-First Data", desc: "Deep coverage of Indian businesses, startups, news, jobs, and locations — data that global APIs miss." },
  { icon: "🔒", title: "Enterprise Security", desc: "TLS 1.3, API key rotation, IP allowlisting, audit logs, and SOC 2-ready infrastructure." },
  { icon: "📈", title: "Scales with You", desc: "Start free, scale to millions of calls without migrations. Pricing grows linearly, not exponentially." },
  { icon: "🤖", title: "AI-Native", desc: "Every API is AI-enhanced — results ranked by relevance, summaries generated on demand, entities extracted automatically." },
  { icon: "🛠️", title: "Developer-First DX", desc: "OpenAPI 3.0 spec, SDKs for JS/Python/Go, interactive playground, and detailed error messages." },
];

export default function ZAPIPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fa]">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-r from-[#202124] via-[#37474F] to-[#202124] py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 text-xs px-3 py-1 rounded-full mb-4">
            💼 Zoogel Business API — Paid Plans
          </div>
          <h1 className="text-4xl font-black text-white mb-4">
            The Internet Intelligence API
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            12 powerful APIs covering search, business intelligence, news, trends, knowledge graph, maps, jobs, and AI — built for Indian products and global ambitions.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link href="/signin" className="px-6 py-3 bg-white text-[#202124] font-bold rounded-full hover:bg-gray-100 transition-colors">
              Get Free API Key
            </Link>
            <Link href="/zdeveloper" className="px-6 py-3 bg-transparent text-white font-semibold rounded-full border border-white/40 hover:border-white transition-colors">
              View API Docs →
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white border-b border-[#e8eaed] py-5">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: "API Calls / Day", value: "50M+", color: "#1a73e8" },
            { label: "APIs Available", value: "12", color: "#34a853" },
            { label: "Avg Latency", value: "<80ms", color: "#ea4335" },
            { label: "Uptime (30d)", value: "99.97%", color: "#f29900" },
          ].map(s => (
            <div key={s.label}>
              <p className="text-2xl font-black" style={{ color: s.color }}>{s.value}</p>
              <p className="text-xs text-[#9aa0a6] mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 space-y-12">

        {/* Pricing */}
        <section>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-black text-[#202124] mb-2">Simple, Transparent Pricing</h2>
            <p className="text-sm text-[#5f6368]">Start free. Scale as you grow. No hidden fees, no surprise bills.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {PLANS.map(plan => (
              <div key={plan.name}
                className="rounded-2xl border-2 p-5 flex flex-col relative"
                style={{ background: plan.name === "Enterprise" ? plan.bg : "white", borderColor: plan.border }}>
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#1a73e8] text-white text-[10px] font-bold px-3 py-0.5 rounded-full whitespace-nowrap">
                    {plan.badge}
                  </div>
                )}
                <div className="mb-4">
                  <p className={`text-sm font-bold ${plan.textColor || "text-[#202124]"}`}>{plan.name}</p>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className={`text-2xl font-black ${plan.textColor || "text-[#202124]"}`}>{plan.price}</span>
                    {plan.period && <span className={`text-xs ${plan.subColor || "text-[#9aa0a6]"}`}>{plan.period}</span>}
                  </div>
                </div>
                <ul className="space-y-1.5 flex-1 mb-5">
                  {plan.features.map(f => (
                    <li key={f} className={`flex items-start gap-1.5 text-xs ${plan.subColor || "text-[#5f6368]"}`}>
                      <span style={{ color: plan.color }} className="shrink-0 mt-0.5 font-bold">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href={plan.name === "Enterprise" ? "/signin" : "/signin"}
                  className={`block text-center py-2.5 rounded-xl text-sm font-semibold transition-colors ${plan.ctaStyle}`}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* API Catalogue */}
        <section>
          <h2 className="text-xl font-bold text-[#202124] mb-5">Available APIs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {APIS.map(api => (
              <div key={api.name} className="bg-white rounded-2xl border border-[#e8eaed] p-4 hover:shadow-sm transition-all">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xl">{api.emoji}</span>
                  <div>
                    <p className="text-sm font-bold text-[#202124]">{api.name}</p>
                    <p className="text-[10px] text-[#9aa0a6]">{api.endpoints} endpoints</p>
                  </div>
                </div>
                <p className="text-xs text-[#5f6368] leading-relaxed">{api.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Zoogel API */}
        <section>
          <h2 className="text-xl font-bold text-[#202124] mb-5">Why Choose Zoogel Business API?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {WHY_ZOOGEL.map(w => (
              <div key={w.title} className="bg-white rounded-2xl border border-[#e8eaed] p-5 hover:shadow-sm transition-all">
                <div className="text-2xl mb-2">{w.icon}</div>
                <p className="text-sm font-bold text-[#202124] mb-1">{w.title}</p>
                <p className="text-xs text-[#5f6368] leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quick start */}
        <section className="bg-[#202124] rounded-2xl p-6 text-white">
          <h2 className="text-lg font-bold mb-4">Quick Start — 2 Lines of Code</h2>
          <div className="bg-black/40 rounded-xl p-4 font-mono text-sm text-green-300 mb-4 overflow-x-auto">
            <p className="text-gray-400 text-xs mb-2"># Install SDK</p>
            <p>npm install @zoogel/sdk</p>
            <br />
            <p className="text-gray-400 text-xs mb-2"># Search anything</p>
            <p>{'const z = new Zoogel({ apiKey: "YOUR_KEY" });'}</p>
            <p>{'const results = await z.search("India startups fintech");'}</p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <Link href="/zdeveloper" className="px-5 py-2.5 bg-white text-[#202124] text-sm font-bold rounded-xl hover:bg-gray-100 transition-colors">
              Full API Docs →
            </Link>
            <Link href="/signin" className="px-5 py-2.5 bg-white/10 text-white text-sm font-medium rounded-xl hover:bg-white/20 transition-colors border border-white/20">
              Get Free API Key
            </Link>
          </div>
        </section>

        {/* Enterprise CTA */}
        <section className="bg-gradient-to-r from-[#34a853] to-[#0d652d] rounded-2xl p-8 text-white text-center">
          <h2 className="text-2xl font-black mb-2">Need Enterprise Scale?</h2>
          <p className="text-green-100 text-sm mb-6 max-w-xl mx-auto">
            Custom SLAs, dedicated infrastructure, on-premise deployment, and a dedicated account manager. Let&apos;s build together.
          </p>
          <Link href="/signin" className="inline-block px-8 py-3 bg-white text-[#34a853] font-bold rounded-full hover:bg-green-50 transition-colors">
            Talk to Sales →
          </Link>
        </section>
      </div>

      <Footer />
    </div>
  );
}
