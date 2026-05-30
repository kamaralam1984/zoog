"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Building2, TrendingUp, Star, MapPin, Globe, Loader2, Shield, X, BarChart2, Trophy, Users, ExternalLink } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import api from "@/lib/api";

const INDUSTRIES = ["All", "Technology", "Finance", "Healthcare", "E-Commerce", "Manufacturing", "Consulting", "Media", "Real Estate"];
const INDUSTRY_COLORS: Record<string, string> = {
  Technology: "#1a73e8", Finance: "#34a853", Healthcare: "#ea4335",
  "E-Commerce": "#f29900", Manufacturing: "#9334e6", Consulting: "#00acc1",
  Media: "#e91e63", "Real Estate": "#795548", "Food Tech": "#ff5722",
  Gaming: "#607d8b", Travel: "#009688", EdTech: "#3f51b5",
  Telecommunications: "#ff9800", Transportation: "#8bc34a",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={11} className={i < Math.floor(rating) ? "text-[#f29900] fill-[#f29900]" : "text-[#dadce0]"} />
      ))}
      <span className="text-xs text-[#5f6368] ml-1">{rating}</span>
    </div>
  );
}

export default function ZBusinessPage() {
  const [activeIndustry, setActiveIndustry] = useState("All");
  const [searchQ, setSearchQ] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [businesses, setBusinesses] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  // Intelligence panels
  const [analytics, setAnalytics] = useState<any>(null);
  const [rankings, setRankings] = useState<any[]>([]);
  const [selectedBiz, setSelectedBiz] = useState<any>(null);
  const [competitors, setCompetitors] = useState<any[]>([]);
  const [loadingCompetitors, setLoadingCompetitors] = useState(false);
  const [activePanel, setActivePanel] = useState<"report" | "rankings">("report");

  const fetchBusinesses = useCallback(async () => {
    setLoading(true);
    try {
      const industry = activeIndustry === "All" ? undefined : activeIndustry;
      const data: any = searchQ
        ? await api.business.search(searchQ, page)
        : await api.business.getAll(page, 9, industry, undefined);
      setBusinesses(data.data || []);
      setTotal(data.total || 0);
    } catch { setBusinesses([]); }
    finally { setLoading(false); }
  }, [activeIndustry, searchQ, page]);

  useEffect(() => { fetchBusinesses(); }, [fetchBusinesses]);

  useEffect(() => {
    api.business.analytics().then(setAnalytics).catch(() => {});
    api.business.rankings(5).then((d: any) => setRankings(Array.isArray(d) ? d : [])).catch(() => {});
  }, []);

  const openBiz = async (biz: any) => {
    setSelectedBiz(biz);
    setCompetitors([]);
    setLoadingCompetitors(true);
    try {
      const data: any = await api.business.competitors(biz.id, 4);
      setCompetitors(Array.isArray(data) ? data : []);
    } catch { setCompetitors([]); }
    finally { setLoadingCompetitors(false); }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQ(searchInput);
    setPage(1);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-[#1a73e8] to-[#1557b0] py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3 mb-2">
            <Building2 size={32} /> ZBusiness
          </h1>
          <p className="text-blue-100 mb-5 text-sm">Discover, research, and analyse businesses worldwide</p>
          <form onSubmit={handleSearch} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 max-w-2xl">
            <Search size={20} className="text-[#9aa0a6]" />
            <input type="text" value={searchInput} onChange={e => setSearchInput(e.target.value)}
              placeholder="Search businesses, companies, industries..."
              className="flex-1 outline-none text-[#202124] placeholder-[#9aa0a6] text-sm" />
            <button type="submit" className="px-4 py-1.5 bg-[#1a73e8] text-white text-sm rounded-lg hover:bg-[#1557b0] transition-colors">
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Stats bar */}
      <div className="bg-[#f8f9fa] border-b border-[#dadce0] py-3">
        <div className="max-w-6xl mx-auto px-6 flex gap-8 overflow-x-auto">
          {[
            { label: "Total Listed", value: analytics?.total ? `${analytics.total}` : "—", color: "#1a73e8" },
            { label: "Industries", value: analytics?.industries?.length ? `${analytics.industries.length}` : "—", color: "#34a853" },
            { label: "Avg Rating", value: analytics?.industries?.length ? (analytics.industries.reduce((s: number, i: any) => s + i.avgRating, 0) / analytics.industries.length).toFixed(1) : "—", color: "#f29900" },
            { label: "Top Rated", value: rankings[0]?.name?.split(" ")[0] || "—", color: "#ea4335" },
          ].map(s => (
            <div key={s.label} className="text-center shrink-0">
              <p className="text-xl font-bold" style={{ color: s.color }}>{s.value}</p>
              <p className="text-xs text-[#5f6368]">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 max-w-6xl mx-auto w-full px-6 py-8 flex gap-8">

        {/* ── Left: Company listing ── */}
        <div className="flex-1 min-w-0">
          {/* Industry filters */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {INDUSTRIES.map(ind => (
              <button key={ind} onClick={() => { setActiveIndustry(ind); setPage(1); }}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeIndustry === ind ? "bg-[#1a73e8] text-white" : "bg-[#f1f3f4] text-[#5f6368] hover:bg-[#e8f0fe] hover:text-[#1a73e8]"
                }`}>{ind}
              </button>
            ))}
          </div>

          {searchQ && (
            <div className="flex items-center gap-2 mb-4">
              <p className="text-sm text-[#5f6368]">Results for <strong>"{searchQ}"</strong></p>
              <button onClick={() => { setSearchQ(""); setSearchInput(""); }} className="text-[#ea4335] text-xs hover:underline">Clear</button>
            </div>
          )}

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 size={32} className="animate-spin text-[#1a73e8]" />
            </div>
          ) : businesses.length === 0 ? (
            <div className="text-center py-20">
              <Building2 size={48} className="text-[#dadce0] mx-auto mb-4" />
              <p className="text-[#5f6368]">No businesses found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {businesses.map((biz: any, i: number) => (
                <motion.div key={biz.id || i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <button onClick={() => openBiz(biz)} className="w-full text-left product-card block p-5 bg-white rounded-2xl border border-[#f1f3f4] hover:border-[#1a73e8] hover:shadow-md transition-all h-full">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold text-white shrink-0"
                        style={{ background: INDUSTRY_COLORS[biz.industry] || "#1a73e8" }}>
                        {biz.name?.[0] || "B"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1">
                          <h3 className="font-semibold text-[#202124] truncate text-sm">{biz.name}</h3>
                          {biz.isVerified && <Shield size={12} className="text-[#1a73e8] shrink-0" />}
                        </div>
                        <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                          style={{ background: `${INDUSTRY_COLORS[biz.industry] || "#1a73e8"}18`, color: INDUSTRY_COLORS[biz.industry] || "#1a73e8" }}>
                          {biz.industry || "General"}
                        </span>
                      </div>
                    </div>
                    {biz.description && <p className="text-xs text-[#5f6368] mb-3 line-clamp-2">{biz.description}</p>}
                    <div className="space-y-1 text-xs text-[#9aa0a6]">
                      {biz.location && <div className="flex items-center gap-1.5"><MapPin size={11} /> {biz.location}</div>}
                      {biz.employees && <div className="flex items-center gap-1.5"><Users size={11} /> {biz.employees}</div>}
                      {biz.founded && <div className="flex items-center gap-1.5"><TrendingUp size={11} /> Est. {biz.founded}</div>}
                    </div>
                    {biz.rating && <div className="mt-3"><StarRating rating={biz.rating} /></div>}
                  </button>
                </motion.div>
              ))}
            </div>
          )}

          {businesses.length > 0 && (
            <div className="flex items-center justify-center gap-3 mt-10">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="px-4 py-2 text-sm text-[#1a73e8] border border-[#dadce0] rounded-full hover:bg-[#e8f0fe] disabled:opacity-40 transition-colors">← Prev</button>
              <span className="text-sm text-[#5f6368]">Page {page}</span>
              <button onClick={() => setPage(p => p + 1)} disabled={businesses.length < 9}
                className="px-4 py-2 text-sm text-[#1a73e8] border border-[#dadce0] rounded-full hover:bg-[#e8f0fe] disabled:opacity-40 transition-colors">Next →</button>
            </div>
          )}
        </div>

        {/* ── Right: Intelligence sidebar ── */}
        <div className="w-72 shrink-0 hidden lg:block">
          {/* Panel tabs */}
          <div className="flex rounded-xl overflow-hidden border border-[#dadce0] mb-4">
            {(["report", "rankings"] as const).map(p => (
              <button key={p} onClick={() => setActivePanel(p)}
                className={`flex-1 py-2 text-xs font-semibold capitalize transition-colors ${
                  activePanel === p ? "bg-[#1a73e8] text-white" : "bg-white text-[#5f6368] hover:bg-[#f8f9fa]"
                }`}>
                {p === "report" ? "📊 Industry Report" : "🏆 Rankings"}
              </button>
            ))}
          </div>

          {/* Industry Report */}
          {activePanel === "report" && (
            <div className="bg-white rounded-2xl border border-[#f1f3f4] p-4">
              <div className="flex items-center gap-2 mb-4">
                <BarChart2 size={16} className="text-[#1a73e8]" />
                <h3 className="text-sm font-semibold text-[#202124]">Industry Breakdown</h3>
              </div>
              {!analytics ? (
                <div className="flex justify-center py-6"><Loader2 size={20} className="animate-spin text-[#dadce0]" /></div>
              ) : (
                <div className="space-y-3">
                  {analytics.industries.map((ind: any) => {
                    const color = INDUSTRY_COLORS[ind.industry] || "#9aa0a6";
                    const pct = Math.round((ind.count / analytics.total) * 100);
                    return (
                      <div key={ind.industry}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium text-[#202124] truncate">{ind.industry}</span>
                          <span className="text-xs text-[#9aa0a6] ml-2 shrink-0">{ind.count} · ⭐{ind.avgRating}</span>
                        </div>
                        <div className="h-1.5 bg-[#f1f3f4] rounded-full overflow-hidden">
                          <motion.div className="h-full rounded-full"
                            style={{ background: color }}
                            initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.6, delay: 0.1 }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Rankings */}
          {activePanel === "rankings" && (
            <div className="bg-white rounded-2xl border border-[#f1f3f4] p-4">
              <div className="flex items-center gap-2 mb-4">
                <Trophy size={16} className="text-[#f29900]" />
                <h3 className="text-sm font-semibold text-[#202124]">Top Ranked</h3>
              </div>
              {rankings.length === 0 ? (
                <div className="flex justify-center py-6"><Loader2 size={20} className="animate-spin text-[#dadce0]" /></div>
              ) : (
                <div className="space-y-3">
                  {rankings.map((biz: any, i: number) => (
                    <button key={biz.id} onClick={() => openBiz(biz)}
                      className="w-full flex items-center gap-3 hover:bg-[#f8f9fa] rounded-xl p-2 -mx-2 transition-colors text-left">
                      <span className={`text-sm font-bold w-6 text-center ${i === 0 ? "text-[#f29900]" : i === 1 ? "text-[#9aa0a6]" : "text-[#cd7f32]"}`}>
                        {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`}
                      </span>
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold text-white shrink-0"
                        style={{ background: INDUSTRY_COLORS[biz.industry] || "#1a73e8" }}>
                        {biz.name?.[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-[#202124] truncate">{biz.name}</p>
                        <p className="text-[10px] text-[#9aa0a6]">⭐ {biz.rating} · {biz.industry}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Growth insights */}
          <div className="mt-4 bg-gradient-to-br from-[#e8f0fe] to-white rounded-2xl border border-[#dadce0] p-4">
            <h3 className="text-xs font-semibold text-[#202124] mb-3 flex items-center gap-1.5">📈 Growth Insights</h3>
            <div className="space-y-2 text-xs text-[#5f6368]">
              <p>• Technology sector leads with highest avg rating</p>
              <p>• Finance & FinTech fastest growing segment</p>
              <p>• Most companies based in Bengaluru & Mumbai</p>
              <p>• 2014–2018 founding years dominate top rankings</p>
            </div>
            <Link href="/zresearch" className="text-xs text-[#1a73e8] font-medium mt-3 block hover:underline">
              View full market report →
            </Link>
          </div>
        </div>
      </div>

      {/* ── Competitor drawer ── */}
      <AnimatePresence>
        {selectedBiz && (
          <motion.div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setSelectedBiz(null)} />
            <motion.div className="relative bg-white rounded-t-3xl sm:rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl"
              initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }}>
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-bold text-white"
                      style={{ background: INDUSTRY_COLORS[selectedBiz.industry] || "#1a73e8" }}>
                      {selectedBiz.name?.[0]}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-xl font-bold text-[#202124]">{selectedBiz.name}</h2>
                        {selectedBiz.isVerified && <Shield size={16} className="text-[#1a73e8]" />}
                      </div>
                      <span className="text-sm px-2 py-0.5 rounded-full font-medium"
                        style={{ background: `${INDUSTRY_COLORS[selectedBiz.industry] || "#1a73e8"}18`, color: INDUSTRY_COLORS[selectedBiz.industry] || "#1a73e8" }}>
                        {selectedBiz.industry}
                      </span>
                      {selectedBiz.rating && <div className="mt-1"><StarRating rating={selectedBiz.rating} /></div>}
                    </div>
                  </div>
                  <button onClick={() => setSelectedBiz(null)} className="text-[#9aa0a6] hover:text-[#5f6368] p-1">
                    <X size={22} />
                  </button>
                </div>

                {/* Details grid */}
                {selectedBiz.description && (
                  <p className="text-sm text-[#5f6368] mb-5 leading-relaxed">{selectedBiz.description}</p>
                )}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {[
                    { icon: <MapPin size={14} />, label: "Location", value: selectedBiz.location },
                    { icon: <Users size={14} />, label: "Employees", value: selectedBiz.employees },
                    { icon: <TrendingUp size={14} />, label: "Founded", value: selectedBiz.founded },
                    { icon: <Globe size={14} />, label: "Website", value: selectedBiz.website },
                  ].filter(d => d.value).map(d => (
                    <div key={d.label} className="bg-[#f8f9fa] rounded-xl p-3">
                      <div className="flex items-center gap-1.5 text-[#9aa0a6] mb-1">{d.icon}<span className="text-xs">{d.label}</span></div>
                      {d.label === "Website"
                        ? <a href={d.value} target="_blank" rel="noopener noreferrer" className="text-xs text-[#1a73e8] hover:underline flex items-center gap-1 truncate">{d.value} <ExternalLink size={10} /></a>
                        : <p className="text-xs font-medium text-[#202124]">{d.value}</p>}
                    </div>
                  ))}
                </div>

                {/* Competitors */}
                <div>
                  <h3 className="text-sm font-semibold text-[#202124] mb-3 flex items-center gap-2">
                    <Building2 size={15} className="text-[#ea4335]" /> Competitors in {selectedBiz.industry}
                  </h3>
                  {loadingCompetitors ? (
                    <div className="flex justify-center py-4"><Loader2 size={20} className="animate-spin text-[#dadce0]" /></div>
                  ) : competitors.length === 0 ? (
                    <p className="text-xs text-[#9aa0a6]">No competitors found in this industry.</p>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      {competitors.map((c: any) => (
                        <button key={c.id} onClick={() => openBiz(c)}
                          className="flex items-center gap-3 p-3 bg-[#f8f9fa] rounded-xl hover:bg-[#e8f0fe] transition-colors text-left">
                          <div className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold text-white shrink-0"
                            style={{ background: INDUSTRY_COLORS[c.industry] || "#1a73e8" }}>
                            {c.name?.[0]}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#202124] truncate">{c.name}</p>
                            {c.rating && <p className="text-[10px] text-[#9aa0a6]">⭐ {c.rating}</p>}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
