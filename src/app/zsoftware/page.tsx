"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Monitor, Search, Star, Download, Shield, Loader2, ExternalLink } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import api from "@/lib/api";

const CATS = ["All","Developer Tools","Design","Productivity","AI/ML","Database","Security","Analytics","Communication"];
const TYPES = ["All","Open Source","Freemium","SaaS","Enterprise"];

const TYPE_COLORS: Record<string,string> = {
  "Open Source": "bg-[#e6f4ea] text-[#34a853]",
  "Freemium":    "bg-[#e8f0fe] text-[#1a73e8]",
  "SaaS":        "bg-[#fef7e0] text-[#f29900]",
  "Enterprise":  "bg-[#fce8e6] text-[#ea4335]",
};

export default function ZSoftwarePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeType, setActiveType] = useState("All");
  const [searchInput, setSearchInput] = useState("");
  const [searchQ, setSearchQ] = useState("");
  const [software, setSoftware] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchSoftware = useCallback(async () => {
    setLoading(true);
    try {
      const category = activeCategory === "All" ? undefined : activeCategory;
      const type     = activeType     === "All" ? undefined : activeType;
      const data: any = searchQ
        ? await api.software.search(searchQ)
        : await api.software.getAll(page, 12, category, type);
      setSoftware(data.data || []);
      setTotal(data.total || 0);
    } catch {
      setSoftware([]);
    } finally {
      setLoading(false);
    }
  }, [activeCategory, activeType, searchQ, page]);

  useEffect(() => { fetchSoftware(); }, [fetchSoftware]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQ(searchInput);
    setPage(1);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-[#fbbc04] to-[#f29900] py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3 mb-2">
            <Monitor size={32}/> ZSoftware
          </h1>
          <p className="text-yellow-100 mb-6 text-sm">Discover the world's best software tools and applications</p>
          <form onSubmit={handleSearch} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 max-w-2xl">
            <Search size={20} className="text-[#9aa0a6]"/>
            <input type="text" value={searchInput} onChange={e => setSearchInput(e.target.value)}
              placeholder="Search software, tools, frameworks..."
              className="flex-1 outline-none text-[#202124] placeholder-[#9aa0a6] text-sm"/>
            <button type="submit" className="px-4 py-1.5 bg-[#f29900] text-white text-sm rounded-lg hover:bg-[#e08600] transition-colors">
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-[#f8f9fa] border-b border-[#dadce0] py-4">
        <div className="max-w-5xl mx-auto px-6 flex gap-8 overflow-x-auto">
          {[
            { label: "Software Listed", value: total > 0 ? `${total}` : "100K+", color: "#f29900" },
            { label: "Categories", value: "200+", color: "#1a73e8" },
            { label: "Open Source", value: "45K+", color: "#34a853" },
            { label: "Verified", value: "30K+", color: "#ea4335" },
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
            <span className="text-xs font-medium text-[#5f6368] shrink-0 flex items-center">Category:</span>
            {CATS.map(cat => (
              <button key={cat} onClick={() => { setActiveCategory(cat); setPage(1); }}
                className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeCategory === cat ? "bg-[#fbbc04] text-white" : "bg-[#f1f3f4] text-[#5f6368] hover:bg-[#fef7e0]"
                }`}>{cat}
              </button>
            ))}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            <span className="text-xs font-medium text-[#5f6368] shrink-0 flex items-center">Type:</span>
            {TYPES.map(t => (
              <button key={t} onClick={() => { setActiveType(t); setPage(1); }}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  activeType === t ? "bg-[#1a73e8] text-white" : "bg-[#f1f3f4] text-[#5f6368] hover:bg-[#e8f0fe]"
                }`}>{t}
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
            <Loader2 size={32} className="animate-spin text-[#fbbc04]"/>
          </div>
        ) : software.length === 0 ? (
          <div className="text-center py-20">
            <Monitor size={48} className="text-[#dadce0] mx-auto mb-4"/>
            <p className="text-[#5f6368]">No software found. Try different filters.</p>
            <Link href="/signin" className="mt-4 inline-block px-6 py-2 bg-[#fbbc04] text-white rounded-full text-sm hover:bg-[#f29900] transition-colors">
              + Submit Software
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {software.map((sw: any, i: number) => (
              <motion.div key={sw.id || i} initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:i*0.04}}>
                <div className="product-card flex flex-col p-4 bg-white rounded-2xl border border-[#f1f3f4] hover:border-[#dadce0] h-full">
                  {/* Icon + name */}
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-12 h-12 bg-[#fef7e0] rounded-xl flex items-center justify-center text-xl font-bold text-[#f29900] shrink-0">
                      {sw.name?.[0] || "S"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1">
                        <h3 className="font-semibold text-[#202124] text-sm truncate">{sw.name}</h3>
                        {sw.isVerified && <Shield size={11} className="text-[#1a73e8] shrink-0"/>}
                      </div>
                      {sw.type && (
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${TYPE_COLORS[sw.type] || "bg-[#f1f3f4] text-[#5f6368]"}`}>
                          {sw.type}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  {sw.description && (
                    <p className="text-xs text-[#5f6368] leading-snug mb-3 flex-1 line-clamp-2">{sw.description}</p>
                  )}

                  {/* Category */}
                  {sw.category && (
                    <span className="text-xs text-[#9aa0a6] mb-3 block">{sw.category}</span>
                  )}

                  {/* Stats + links */}
                  <div className="flex items-center justify-between mt-auto pt-3 border-t border-[#f1f3f4]">
                    <div className="flex items-center gap-1">
                      {sw.rating ? (
                        <>
                          <Star size={11} className="text-[#f29900] fill-[#f29900]"/>
                          <span className="text-xs font-medium text-[#202124]">{sw.rating}</span>
                        </>
                      ) : <span className="text-xs text-[#9aa0a6]">No rating</span>}
                    </div>
                    <div className="flex items-center gap-2">
                      {sw.downloads && (
                        <span className="flex items-center gap-1 text-xs text-[#9aa0a6]">
                          <Download size={10}/> {sw.downloads}
                        </span>
                      )}
                      {sw.website && (
                        <Link href={sw.website} target="_blank"
                          className="text-[#1a73e8] hover:text-[#1557b0] transition-colors">
                          <ExternalLink size={13}/>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Submit CTA + Pagination */}
        <div className="flex items-center justify-between mt-10">
          <Link href="/signin"
            className="px-6 py-2.5 bg-[#fbbc04] text-white text-sm font-medium rounded-full hover:bg-[#f29900] transition-colors">
            + Submit Software
          </Link>
          {software.length > 0 && (
            <div className="flex items-center gap-3">
              <button onClick={() => setPage(p => Math.max(1,p-1))} disabled={page===1}
                className="px-4 py-2 text-sm text-[#1a73e8] border border-[#dadce0] rounded-full hover:bg-[#e8f0fe] disabled:opacity-40 transition-colors">
                ← Prev
              </button>
              <span className="text-sm text-[#5f6368]">Page {page}</span>
              <button onClick={() => setPage(p => p+1)} disabled={software.length < 12}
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
