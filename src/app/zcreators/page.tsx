"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Search, Users, MapPin, Loader2, ExternalLink, Code2 } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import api from "@/lib/api";

const CREATOR_TYPES = [
  { key: "all", label: "All Creators", icon: "🎨" },
  { key: "developer", label: "Developers", icon: "💻" },
  { key: "designer", label: "Designers", icon: "🎭" },
  { key: "writer", label: "Writers", icon: "✍️" },
];
const LANGS = ["", "javascript", "python", "typescript", "rust", "go"];

export default function ZCreatorsPage() {
  const [activeType, setActiveType] = useState("all");
  const [searchInput, setSearchInput] = useState("");
  const [searchQ, setSearchQ] = useState("india");
  const [creators, setCreators] = useState<any[]>([]);
  const [trending, setTrending] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [activeLang, setActiveLang] = useState("");

  const fetchCreators = useCallback(async () => {
    setLoading(true);
    try {
      const data: any = await api.discovery.creators(searchQ, activeType, page);
      setCreators(data.creators || []);
      setTotal(data.total || 0);
    } catch { setCreators([]); }
    finally { setLoading(false); }
  }, [searchQ, activeType, page]);

  useEffect(() => { fetchCreators(); }, [fetchCreators]);
  useEffect(() => {
    api.discovery.trendingCreators(activeLang).then((d: any) => setTrending(d.creators || [])).catch(() => {});
  }, [activeLang]);

  const handleSearch = (e: React.FormEvent) => { e.preventDefault(); setSearchQ(searchInput || "india"); setPage(1); };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="bg-gradient-to-r from-[#34a853] to-[#00897b] py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3 mb-2">🎨 ZCreators</h1>
          <p className="text-green-100 mb-5 text-sm">Discover developers, designers, and creators from GitHub</p>
          <form onSubmit={handleSearch} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 max-w-2xl">
            <Search size={20} className="text-[#9aa0a6]" />
            <input type="text" value={searchInput} onChange={e => setSearchInput(e.target.value)}
              placeholder="Search creators by name, location, topic..."
              className="flex-1 outline-none text-[#202124] placeholder-[#9aa0a6] text-sm" />
            <button type="submit" className="px-4 py-1.5 bg-[#34a853] text-white text-sm rounded-lg hover:bg-[#2d9249] transition-colors">Search</button>
          </form>
        </div>
      </div>

      <div className="bg-[#f8f9fa] border-b border-[#dadce0] py-3">
        <div className="max-w-6xl mx-auto px-6 flex gap-8">
          {[{ label: "Found", value: total > 0 ? `${total.toLocaleString()}+` : "—", color: "#34a853" },
            { label: "Source", value: "GitHub", color: "#1a73e8" },
            { label: "Data", value: "Live", color: "#ea4335" }].map(s => (
            <div key={s.label} className="text-center">
              <p className="text-xl font-bold" style={{ color: s.color }}>{s.value}</p>
              <p className="text-xs text-[#5f6368]">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 max-w-6xl mx-auto w-full px-6 py-8 flex gap-8">
        <div className="flex-1 min-w-0">
          <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
            {CREATOR_TYPES.map(t => (
              <button key={t.key} onClick={() => { setActiveType(t.key); setPage(1); }}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                  activeType === t.key ? "bg-[#34a853] text-white" : "bg-[#f1f3f4] text-[#5f6368] hover:bg-[#e6f4ea] hover:text-[#34a853]"
                }`}>{t.icon} {t.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-20"><Loader2 size={32} className="animate-spin text-[#34a853]" /></div>
          ) : creators.length === 0 ? (
            <div className="text-center py-20 text-[#5f6368]">No creators found.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {creators.map((c: any, i) => (
                <motion.div key={c.id || i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <Link href={c.url || "#"} target="_blank"
                    className="block p-5 bg-white rounded-2xl border border-[#f1f3f4] hover:border-[#34a853] hover:shadow-md transition-all group">
                    <div className="flex items-center gap-3 mb-3">
                      {c.avatar ? <img src={c.avatar} alt={c.name} className="w-12 h-12 rounded-full" />
                        : <div className="w-12 h-12 rounded-full bg-[#e6f4ea] flex items-center justify-center text-xl">👤</div>}
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-[#202124] truncate group-hover:text-[#34a853]">{c.name || c.login}</p>
                        <p className="text-xs text-[#9aa0a6]">@{c.login} · {c.type}</p>
                      </div>
                      <ExternalLink size={14} className="text-[#dadce0] group-hover:text-[#34a853] shrink-0" />
                    </div>
                    {c.bio && <p className="text-xs text-[#5f6368] mb-3 line-clamp-2">{c.bio}</p>}
                    <div className="flex flex-wrap gap-3 text-xs text-[#9aa0a6]">
                      {c.location && <span className="flex items-center gap-1"><MapPin size={11} />{c.location}</span>}
                      {c.followers !== undefined && <span className="flex items-center gap-1"><Users size={11} />{c.followers?.toLocaleString()}</span>}
                      {c.repos !== undefined && <span className="flex items-center gap-1"><Code2 size={11} />{c.repos} repos</span>}
                    </div>
                    {c.company && <p className="text-xs text-[#1a73e8] mt-2">🏢 {c.company}</p>}
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {creators.length > 0 && (
            <div className="flex items-center justify-center gap-3 mt-10">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="px-4 py-2 text-sm text-[#34a853] border border-[#dadce0] rounded-full hover:bg-[#e6f4ea] disabled:opacity-40 transition-colors">← Prev</button>
              <span className="text-sm text-[#5f6368]">Page {page}</span>
              <button onClick={() => setPage(p => p + 1)} disabled={creators.length < 6}
                className="px-4 py-2 text-sm text-[#34a853] border border-[#dadce0] rounded-full hover:bg-[#e6f4ea] disabled:opacity-40 transition-colors">Next →</button>
            </div>
          )}
        </div>

        {/* Trending sidebar */}
        <div className="w-60 shrink-0 hidden lg:block">
          <div className="bg-white rounded-2xl border border-[#f1f3f4] p-4">
            <h3 className="text-sm font-semibold text-[#202124] mb-3">🔥 Top by Language</h3>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {LANGS.map(l => (
                <button key={l} onClick={() => setActiveLang(l)}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${activeLang === l ? "bg-[#34a853] text-white" : "bg-[#f1f3f4] text-[#5f6368] hover:bg-[#e6f4ea]"}`}>
                  {l || "All"}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              {trending.map((c: any, i) => (
                <Link key={c.login} href={`https://github.com/${c.login}`} target="_blank"
                  className="flex items-center gap-2 hover:bg-[#f8f9fa] rounded-lg p-1.5 -mx-1.5 transition-colors">
                  <span className="text-xs font-bold text-[#9aa0a6] w-5 text-center">{i + 1}</span>
                  {c.avatar ? <img src={c.avatar} alt={c.login} className="w-7 h-7 rounded-full" />
                    : <div className="w-7 h-7 rounded-full bg-[#e6f4ea] flex items-center justify-center text-xs">👤</div>}
                  <p className="text-xs font-medium text-[#202124] truncate">{c.login}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
