import Link from "next/link";
import { Code2, Zap, Shield, BarChart3, Globe, BookOpen } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const FREE_APIS = [
  { name: "OpenStreetMap", desc: "Global maps and geolocation data", icon: "🗺️", category: "Maps" },
  { name: "NASA Open APIs", desc: "Space, astronomy, and earth science data", icon: "🚀", category: "Science" },
  { name: "Open Meteo", desc: "Free weather forecast API", icon: "🌤️", category: "Weather" },
  { name: "Open Library", desc: "Books, authors, and publications", icon: "📚", category: "Knowledge" },
  { name: "OpenAlex", desc: "Scholarly works and research papers", icon: "🔬", category: "Research" },
  { name: "TMDB", desc: "Movies, TV shows, and entertainment", icon: "🎬", category: "Media" },
  { name: "GitHub API", desc: "Code repositories and developer data", icon: "💻", category: "Code" },
  { name: "GDELT Project", desc: "Global news events and analysis", icon: "📰", category: "News" },
  { name: "Wikipedia/Wikidata", desc: "Structured world knowledge graph", icon: "🌐", category: "Knowledge" },
  { name: "Exchange Rate API", desc: "Real-time currency conversion", icon: "💱", category: "Finance" },
];

const ZOOGEL_APIS = [
  { name: "ZSearch API", desc: "Web and universal search results", endpoints: 12, rateLimit: "1K/day free" },
  { name: "ZBusiness API", desc: "Business listings and profiles", endpoints: 8, rateLimit: "500/day free" },
  { name: "ZNews API", desc: "News aggregation and trending", endpoints: 6, rateLimit: "2K/day free" },
  { name: "ZKnowledge API", desc: "Knowledge graph queries", endpoints: 10, rateLimit: "1K/day free" },
  { name: "ZTrends API", desc: "Trending topics and analytics", endpoints: 5, rateLimit: "500/day free" },
  { name: "ZDirectory API", desc: "Directory and listing data", endpoints: 15, rateLimit: "1K/day free" },
];

export default function ZDeveloperPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-r from-[#1a73e8] to-[#0d47a1] py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-white flex items-center justify-center gap-3 mb-4">
            <Code2 size={40} /> ZDeveloper
          </h1>
          <p className="text-xl text-blue-100 mb-8">Build powerful applications with Zoogel APIs</p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/zdeveloper/docs" className="px-6 py-3 bg-white text-[#1a73e8] font-semibold rounded-full hover:bg-[#f8f9fa] transition-colors flex items-center gap-2">
              <BookOpen size={18} /> Read Docs
            </Link>
            <Link href="/signin" className="px-6 py-3 bg-transparent text-white font-semibold rounded-full border-2 border-white/50 hover:border-white transition-colors flex items-center gap-2">
              <Zap size={18} /> Get API Key
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-[#f8f9fa] border-b border-[#dadce0] py-6">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: "API Calls/Day", value: "50M+", color: "#1a73e8" },
            { label: "Free APIs Integrated", value: "20+", color: "#34a853" },
            { label: "Developers", value: "10K+", color: "#ea4335" },
            { label: "Uptime", value: "99.9%", color: "#f29900" },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</p>
              <p className="text-sm text-[#5f6368] mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-12">
        {/* Zoogel APIs */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-[#202124] mb-2">Zoogel APIs</h2>
          <p className="text-[#5f6368] mb-6">Access our powerful data endpoints to build your applications</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ZOOGEL_APIS.map((api) => (
              <div key={api.name} className="product-card p-5 bg-white rounded-2xl border border-[#f1f3f4] hover:border-[#dadce0]">
                <h3 className="font-semibold text-[#202124] mb-1">{api.name}</h3>
                <p className="text-sm text-[#5f6368] mb-4">{api.desc}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#1a73e8] bg-[#e8f0fe] px-2 py-1 rounded-full">{api.endpoints} endpoints</span>
                  <span className="text-[#34a853] bg-[#e6f4ea] px-2 py-1 rounded-full">{api.rateLimit}</span>
                </div>
                <button className="w-full mt-3 py-2 text-sm font-medium text-[#1a73e8] border border-[#dadce0] rounded-lg hover:bg-[#e8f0fe] transition-colors">
                  View Docs →
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Free APIs */}
        <section>
          <h2 className="text-2xl font-bold text-[#202124] mb-2">Integrated Free APIs</h2>
          <p className="text-[#5f6368] mb-6">All available through the Zoogel API Gateway — no separate keys needed</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {FREE_APIS.map((api) => (
              <div key={api.name} className="product-card flex items-start gap-3 p-4 bg-white rounded-xl border border-[#f1f3f4] hover:border-[#dadce0]">
                <span className="text-2xl">{api.icon}</span>
                <div>
                  <p className="text-sm font-semibold text-[#202124]">{api.name}</p>
                  <p className="text-xs text-[#5f6368] mt-0.5">{api.desc}</p>
                  <span className="text-xs text-[#1a73e8] mt-1 inline-block">{api.category}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
