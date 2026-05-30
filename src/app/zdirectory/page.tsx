"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Search, Loader2, ExternalLink, BookOpen, Building2, Rocket, Monitor, Star } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import api from "@/lib/api";

type DirType = "all" | "companies" | "startups" | "software" | "creators" | "agencies" | "brands" | "products" | "marketplace" | "knowledge";

const TABS: { key: DirType; label: string; icon: string; color: string }[] = [
  { key: "all",         label: "All",         icon: "🗂️",  color: "#1a73e8" },
  { key: "companies",   label: "Companies",   icon: "🏢",  color: "#1a73e8" },
  { key: "startups",    label: "Startups",    icon: "🚀",  color: "#ea4335" },
  { key: "software",    label: "Software",    icon: "💻",  color: "#4285f4" },
  { key: "creators",    label: "Creators",    icon: "🎨",  color: "#34a853" },
  { key: "agencies",    label: "Agencies",    icon: "🏪",  color: "#00acc1" },
  { key: "brands",      label: "Brands",      icon: "🏷️",  color: "#a142f4" },
  { key: "products",    label: "Products",    icon: "📦",  color: "#f29900" },
  { key: "marketplace", label: "Marketplace", icon: "🛒",  color: "#f57c00" },
  { key: "knowledge",   label: "Knowledge",   icon: "📚",  color: "#00897b" },
];

const TYPE_LINKS: Partial<Record<DirType, string>> = {
  companies: "/zbusiness", startups: "/zstartups", software: "/zsoftware",
  creators: "/zcreators", marketplace: "/zmarket",
};

export default function ZDirectoryPage() {
  const [activeTab, setActiveTab] = useState<DirType>("all");
  const [searchInput, setSearchInput] = useState("");
  const [searchQ, setSearchQ] = useState("india");
  const [items, setItems] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const data: any = await api.directory.search(searchQ, activeTab, page);
      setItems(data.items || []);
      setTotal(data.total || 0);
    } catch { setItems([]); }
    finally { setLoading(false); }
  }, [searchQ, activeTab, page]);

  useEffect(() => { fetchItems(); }, [fetchItems]);
  useEffect(() => { api.directory.stats().then(setStats).catch(() => {}); }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQ(searchInput || "india");
    setPage(1);
  };

  const activeColor = TABS.find(t => t.key === activeTab)?.color || "#1a73e8";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-[#1a73e8] to-[#4285f4] py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3 mb-2">
            <BookOpen size={32} /> ZDirectory
          </h1>
          <p className="text-blue-100 mb-5 text-sm">The complete Zoogel directory — companies, startups, creators, brands, products, knowledge and more</p>
          <form onSubmit={handleSearch} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 max-w-2xl">
            <Search size={20} className="text-[#9aa0a6]" />
            <input type="text" value={searchInput} onChange={e => setSearchInput(e.target.value)}
              placeholder="Search the entire directory..."
              className="flex-1 outline-none text-[#202124] placeholder-[#9aa0a6] text-sm" />
            <button type="submit" className="px-4 py-1.5 bg-[#1a73e8] text-white text-sm rounded-lg hover:bg-[#1557b0] transition-colors">Search</button>
          </form>
        </div>
      </div>

      {/* Stats bar */}
      {stats && (
        <div className="bg-[#f8f9fa] border-b border-[#dadce0] py-3">
          <div className="max-w-6xl mx-auto px-6 flex gap-6 overflow-x-auto">
            {[
              { label: "Companies", value: stats.companies, icon: "🏢" },
              { label: "Startups", value: stats.startups, icon: "🚀" },
              { label: "Software", value: stats.software, icon: "💻" },
              { label: "Categories", value: stats.categories, icon: "📂" },
              { label: "Total Entries", value: stats.totalEntries + "+", icon: "📊" },
            ].map(s => (
              <div key={s.label} className="text-center shrink-0">
                <p className="text-lg font-bold text-[#1a73e8]">{s.icon} {s.value}</p>
                <p className="text-xs text-[#5f6368]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex-1 max-w-6xl mx-auto w-full px-6 py-6">
        {/* Type tabs */}
        <div className="flex gap-1.5 mb-6 overflow-x-auto pb-2">
          {TABS.map(tab => (
            <button key={tab.key} onClick={() => { setActiveTab(tab.key); setPage(1); }}
              className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                activeTab === tab.key
                  ? "text-white shadow-sm"
                  : "bg-[#f1f3f4] text-[#5f6368] hover:bg-[#e8eaed]"
              }`}
              style={activeTab === tab.key ? { background: tab.color } : {}}>
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Quick links for tabs with dedicated pages */}
        {TYPE_LINKS[activeTab] && (
          <div className="mb-4 flex items-center gap-2 text-sm text-[#5f6368]">
            <span>Dedicated page available:</span>
            <Link href={TYPE_LINKS[activeTab]!}
              className="flex items-center gap-1 text-[#1a73e8] hover:underline font-medium">
              {TABS.find(t => t.key === activeTab)?.label} page <ExternalLink size={12} />
            </Link>
          </div>
        )}

        {/* Results count */}
        {!loading && (
          <p className="text-sm text-[#5f6368] mb-4">
            {total > 0 ? <><span className="font-medium text-[#202124]">{total}</span> results for &quot;{searchQ}&quot;</> : `Searching "${searchQ}"...`}
          </p>
        )}

        {/* Results */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 size={32} className="animate-spin" style={{ color: activeColor }} />
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">🔍</p>
            <p className="text-[#5f6368]">No results found for &quot;{searchQ}&quot; in {activeTab}. Try a different search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {items.map((item: any, i) => {
              const tab = TABS.find(t => t.key === item._type) || TABS[0];
              return (
                <motion.div key={item.id || i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                  <Link href={item.website || item.url || "#"} target={item.website ? "_blank" : "_self"}
                    className="block p-4 bg-white rounded-2xl border border-[#f1f3f4] hover:shadow-md hover:border-[#dadce0] transition-all group h-full">

                    {/* Type badge + icon */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full"
                        style={{ background: `${tab.color}18`, color: tab.color }}>
                        {tab.icon} {tab.label.slice(0, -1)}
                      </span>
                      <ExternalLink size={12} className="text-[#dadce0] group-hover:text-[#1a73e8]" />
                    </div>

                    {/* Image (products) */}
                    {item.image && (
                      <div className="h-20 mb-3 rounded-lg overflow-hidden bg-[#f8f9fa] flex items-center justify-center">
                        <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain p-1"
                          onError={e => { (e.target as any).parentElement.style.display = 'none'; }} />
                      </div>
                    )}

                    {/* Name */}
                    <h3 className="font-semibold text-[#202124] text-sm truncate group-hover:text-[#1a73e8] mb-1">
                      {item.name || item.title || "Untitled"}
                    </h3>

                    {/* Description */}
                    {(item.description || item.bio || item.excerpt) && (
                      <p className="text-xs text-[#5f6368] line-clamp-2 mb-2">
                        {item.description || item.bio || item.excerpt}
                      </p>
                    )}

                    {/* Meta */}
                    <div className="flex flex-wrap gap-2 text-xs text-[#9aa0a6]">
                      {item.location && <span>📍 {item.location}</span>}
                      {item.industry && <span>{item.industry}</span>}
                      {item.sector && <span>{item.sector}</span>}
                      {item.category && <span>{typeof item.category === 'string' ? item.category.split(':').pop() : ''}</span>}
                      {item.rating && <span className="flex items-center gap-0.5"><Star size={10} className="fill-[#f29900] text-[#f29900]" />{item.rating}</span>}
                      {item.followers !== undefined && <span>👥 {item.followers?.toLocaleString()}</span>}
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {items.length > 0 && (
          <div className="flex items-center justify-center gap-3 mt-10">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="px-4 py-2 text-sm border border-[#dadce0] rounded-full hover:bg-[#f1f3f4] disabled:opacity-40 transition-colors"
              style={{ color: activeColor }}>← Prev</button>
            <span className="text-sm text-[#5f6368]">Page {page}</span>
            <button onClick={() => setPage(p => p + 1)} disabled={items.length < 8}
              className="px-4 py-2 text-sm border border-[#dadce0] rounded-full hover:bg-[#f1f3f4] disabled:opacity-40 transition-colors"
              style={{ color: activeColor }}>Next →</button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
