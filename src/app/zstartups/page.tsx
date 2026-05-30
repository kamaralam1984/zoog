"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Rocket, Search, DollarSign, Users, Tag, Loader2, Shield, TrendingUp } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import api from "@/lib/api";

const STAGES = ["All","Pre-Seed","Seed","Series A","Series B","Series C+","IPO"];
const SECTORS = ["All","AI/ML","FinTech","HealthTech","EdTech","CleanTech","SaaS","Web3","SpaceTech"];

const STAGE_COLORS: Record<string,string> = {
  "Pre-Seed": "bg-[#fef7e0] text-[#f29900]",
  "Seed":     "bg-[#e6f4ea] text-[#34a853]",
  "Series A": "bg-[#e8f0fe] text-[#1a73e8]",
  "Series B": "bg-[#fce8e6] text-[#ea4335]",
  "Series C+":"bg-[#f3e8fd] text-[#a142f4]",
  "IPO":      "bg-[#202124] text-white",
};

export default function ZStartupsPage() {
  const [activeStage, setActiveStage] = useState("All");
  const [activeSector, setActiveSector] = useState("All");
  const [searchQ, setSearchQ] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [startups, setStartups] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchStartups = useCallback(async () => {
    setLoading(true);
    try {
      const sector = activeSector === "All" ? undefined : activeSector;
      const stage  = activeStage  === "All" ? undefined : activeStage;
      const data: any = searchQ
        ? await api.startups.search(searchQ)
        : await api.startups.getAll(page, 9, sector, stage);
      setStartups(data.data || []);
      setTotal(data.total || 0);
    } catch {
      setStartups([]);
    } finally {
      setLoading(false);
    }
  }, [activeStage, activeSector, searchQ, page]);

  useEffect(() => { fetchStartups(); }, [fetchStartups]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQ(searchInput);
    setPage(1);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-[#ea4335] to-[#c5221f] py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3 mb-2">
            <Rocket size={32}/> ZStartups
          </h1>
          <p className="text-red-100 mb-6 text-sm">Discover the world's most innovative startups</p>
          <form onSubmit={handleSearch} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 max-w-2xl">
            <Search size={20} className="text-[#9aa0a6]"/>
            <input type="text" value={searchInput} onChange={e => setSearchInput(e.target.value)}
              placeholder="Search startups by name, sector..."
              className="flex-1 outline-none text-[#202124] placeholder-[#9aa0a6] text-sm"/>
            <button type="submit" className="px-4 py-1.5 bg-[#ea4335] text-white text-sm rounded-lg hover:bg-[#c5221f] transition-colors">
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-[#f8f9fa] border-b border-[#dadce0] py-4">
        <div className="max-w-5xl mx-auto px-6 flex gap-8 overflow-x-auto">
          {[
            { label: "Startups Indexed", value: total > 0 ? `${total}+` : "50K+", color: "#ea4335" },
            { label: "Total Funding", value: "$500B+", color: "#34a853" },
            { label: "Sectors", value: "80+", color: "#1a73e8" },
            { label: "Countries", value: "90+", color: "#f29900" },
          ].map(s => (
            <div key={s.label} className="text-center shrink-0">
              <p className="text-xl font-bold" style={{color:s.color}}>{s.value}</p>
              <p className="text-xs text-[#5f6368]">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 max-w-5xl mx-auto w-full px-6 py-8">
        {/* Filters */}
        <div className="flex flex-col gap-3 mb-6">
          <div className="flex gap-2 overflow-x-auto pb-1">
            <span className="text-xs font-medium text-[#5f6368] shrink-0 flex items-center">Stage:</span>
            {STAGES.map(s => (
              <button key={s} onClick={() => { setActiveStage(s); setPage(1); }}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  activeStage === s ? "bg-[#ea4335] text-white" : "bg-[#f1f3f4] text-[#5f6368] hover:bg-[#fce8e6]"
                }`}>{s}
              </button>
            ))}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            <span className="text-xs font-medium text-[#5f6368] shrink-0 flex items-center">Sector:</span>
            {SECTORS.map(s => (
              <button key={s} onClick={() => { setActiveSector(s); setPage(1); }}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  activeSector === s ? "bg-[#1a73e8] text-white" : "bg-[#f1f3f4] text-[#5f6368] hover:bg-[#e8f0fe]"
                }`}>{s}
              </button>
            ))}
          </div>
        </div>

        {searchQ && (
          <p className="text-sm text-[#5f6368] mb-4">
            Results for <strong>"{searchQ}"</strong>
            <button onClick={() => { setSearchQ(""); setSearchInput(""); }} className="ml-2 text-[#ea4335] text-xs hover:underline">Clear</button>
          </p>
        )}

        {/* Loading */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={32} className="animate-spin text-[#ea4335]"/>
          </div>
        ) : startups.length === 0 ? (
          <div className="text-center py-20">
            <Rocket size={48} className="text-[#dadce0] mx-auto mb-4"/>
            <p className="text-[#5f6368]">No startups found. Try different filters.</p>
            <Link href="/signin" className="mt-4 inline-block px-6 py-2 bg-[#ea4335] text-white rounded-full text-sm hover:bg-[#c5221f] transition-colors">
              + Submit Your Startup
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {startups.map((startup: any, i: number) => (
              <motion.div key={startup.id || i} initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:i*0.06}}>
                <Link href={`/startup/${startup.id}`}
                  className="product-card block p-5 bg-white rounded-2xl border border-[#f1f3f4] hover:border-[#dadce0] h-full">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-[#f8f9fa] rounded-xl flex items-center justify-center text-xl font-bold text-[#ea4335]">
                        {startup.name?.[0] || "S"}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-semibold text-[#202124]">{startup.name}</h3>
                          {startup.isVerified && <Shield size={12} className="text-[#1a73e8]"/>}
                        </div>
                        {startup.stage && (
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STAGE_COLORS[startup.stage] || "bg-[#f1f3f4] text-[#5f6368]"}`}>
                            {startup.stage}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  {startup.description && (
                    <p className="text-xs text-[#5f6368] mb-4 leading-snug line-clamp-2">{startup.description}</p>
                  )}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-[#f8f9fa] rounded-lg p-2">
                      <DollarSign size={11} className="text-[#34a853] mx-auto mb-0.5"/>
                      <p className="text-xs font-bold text-[#202124]">{startup.funding || "N/A"}</p>
                      <p className="text-[10px] text-[#9aa0a6]">Raised</p>
                    </div>
                    <div className="bg-[#f8f9fa] rounded-lg p-2">
                      <Users size={11} className="text-[#1a73e8] mx-auto mb-0.5"/>
                      <p className="text-xs font-bold text-[#202124]">{startup.teamSize || "?"}</p>
                      <p className="text-[10px] text-[#9aa0a6]">Team</p>
                    </div>
                    <div className="bg-[#f8f9fa] rounded-lg p-2">
                      <Tag size={11} className="text-[#ea4335] mx-auto mb-0.5"/>
                      <p className="text-xs font-bold text-[#202124] truncate">{startup.sector || "Tech"}</p>
                      <p className="text-[10px] text-[#9aa0a6]">Sector</p>
                    </div>
                  </div>
                  {startup.location && (
                    <p className="text-xs text-[#9aa0a6] mt-3 flex items-center gap-1">
                      <TrendingUp size={10}/> {startup.location} · {startup.founded || ""}
                    </p>
                  )}
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {/* Submit CTA + Pagination */}
        <div className="flex items-center justify-between mt-10">
          <Link href="/signin"
            className="px-6 py-2.5 bg-[#ea4335] text-white text-sm font-medium rounded-full hover:bg-[#c5221f] transition-colors">
            + Submit Your Startup
          </Link>
          {startups.length > 0 && (
            <div className="flex items-center gap-3">
              <button onClick={() => setPage(p => Math.max(1,p-1))} disabled={page===1}
                className="px-4 py-2 text-sm text-[#1a73e8] border border-[#dadce0] rounded-full hover:bg-[#e8f0fe] disabled:opacity-40 transition-colors">
                ← Prev
              </button>
              <span className="text-sm text-[#5f6368]">Page {page}</span>
              <button onClick={() => setPage(p => p+1)} disabled={startups.length < 9}
                className="px-4 py-2 text-sm text-[#1a73e8] border border-[#dadce0] rounded-full hover:bg-[#e8f0fe] disabled:opacity-40 transition-colors">
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
