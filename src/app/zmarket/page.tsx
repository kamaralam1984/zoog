"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Search, ShoppingBag, Star, Package, Loader2, ExternalLink, Tag } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import api from "@/lib/api";

const CATEGORIES = ["All", "Food", "Electronics", "Beauty", "Books", "Software", "Tools"];

export default function ZMarketPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchInput, setSearchInput] = useState("");
  const [searchQ, setSearchQ] = useState("organic");
  const [items, setItems] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"products" | "marketplace">("products");

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const q = activeCategory === "All" ? searchQ : `${searchQ} ${activeCategory.toLowerCase()}`;
      if (view === "marketplace") {
        const data: any = await api.discovery.marketplace(q, page);
        setItems(data.items || []);
        setTotal(data.items?.length || 0);
      } else {
        const data: any = await api.discovery.products(q, page);
        setItems(data.products || []);
        setTotal(data.total || 0);
      }
    } catch { setItems([]); }
    finally { setLoading(false); }
  }, [searchQ, activeCategory, page, view]);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  const handleSearch = (e: React.FormEvent) => { e.preventDefault(); setSearchQ(searchInput || "organic"); setPage(1); };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="bg-gradient-to-r from-[#fbbc04] to-[#f57c00] py-10 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3 mb-2">🛒 ZMarket</h1>
          <p className="text-yellow-100 mb-5 text-sm">Discover products, open-source tools, and marketplace repos</p>
          <form onSubmit={handleSearch} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 max-w-2xl">
            <Search size={20} className="text-[#9aa0a6]" />
            <input type="text" value={searchInput} onChange={e => setSearchInput(e.target.value)}
              placeholder="Search products, brands, categories..."
              className="flex-1 outline-none text-[#202124] placeholder-[#9aa0a6] text-sm" />
            <button type="submit" className="px-4 py-1.5 bg-[#f57c00] text-white text-sm rounded-lg hover:bg-[#e65100] transition-colors">Search</button>
          </form>
        </div>
      </div>

      {/* View toggle + categories */}
      <div className="bg-[#f8f9fa] border-b border-[#dadce0] py-3 px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-3">
          <div className="flex gap-2">
            {(["products", "marketplace"] as const).map(v => (
              <button key={v} onClick={() => { setView(v); setPage(1); }}
                className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
                  view === v ? "bg-[#f57c00] text-white" : "bg-white text-[#5f6368] border border-[#dadce0] hover:bg-[#fef7e0]"
                }`}>{v === "products" ? "🥡 Products" : "🏪 Marketplace"}</button>
            ))}
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => { setActiveCategory(cat); setPage(1); }}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  activeCategory === cat ? "bg-[#f57c00] text-white" : "bg-white text-[#5f6368] border border-[#dadce0] hover:bg-[#fef7e0]"
                }`}>{cat}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 max-w-5xl mx-auto w-full px-6 py-8">
        {total > 0 && <p className="text-sm text-[#5f6368] mb-4">{total.toLocaleString()} results for "{searchQ}"</p>}

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 size={32} className="animate-spin text-[#f57c00]" /></div>
        ) : items.length === 0 ? (
          <div className="text-center py-20 text-[#5f6368]">No items found. Try a different search.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {items.map((item: any, i) => (
              <motion.div key={item.id || i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                <Link href={item.url || "#"} target="_blank"
                  className="block bg-white rounded-2xl border border-[#f1f3f4] hover:border-[#f57c00] hover:shadow-md transition-all overflow-hidden group">
                  {/* Image */}
                  <div className="h-36 bg-[#fef7e0] flex items-center justify-center overflow-hidden">
                    {item.image || item.thumbnail
                      ? <img src={item.image || item.thumbnail} alt={item.name}
                          className="w-full h-full object-contain p-2" onError={e => { (e.target as any).style.display = 'none'; }} />
                      : <span className="text-4xl">{item.type === 'repo' ? '💻' : '📦'}</span>}
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-semibold text-[#202124] line-clamp-2 group-hover:text-[#f57c00] mb-1">{item.name}</p>
                    {item.brand && <p className="text-xs text-[#9aa0a6] mb-1">{item.brand}</p>}
                    {item.description && <p className="text-xs text-[#5f6368] line-clamp-2 mb-2">{item.description}</p>}
                    <div className="flex items-center justify-between">
                      {item.nutriscore && (
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                          item.nutriscore === 'A' ? 'bg-[#e6f4ea] text-[#34a853]' :
                          item.nutriscore === 'B' ? 'bg-[#fef7e0] text-[#f29900]' : 'bg-[#fce8e6] text-[#ea4335]'
                        }`}>Nutri-{item.nutriscore}</span>
                      )}
                      {item.stars !== undefined && (
                        <span className="text-xs text-[#9aa0a6] flex items-center gap-1"><Star size={10} className="fill-[#f29900] text-[#f29900]" />{item.stars?.toLocaleString()}</span>
                      )}
                      {item.language && <span className="text-xs bg-[#e8f0fe] text-[#1a73e8] px-2 py-0.5 rounded-full">{item.language}</span>}
                      <ExternalLink size={12} className="text-[#dadce0] group-hover:text-[#f57c00]" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {items.length > 0 && (
          <div className="flex items-center justify-center gap-3 mt-10">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="px-4 py-2 text-sm text-[#f57c00] border border-[#dadce0] rounded-full hover:bg-[#fef7e0] disabled:opacity-40 transition-colors">← Prev</button>
            <span className="text-sm text-[#5f6368]">Page {page}</span>
            <button onClick={() => setPage(p => p + 1)} disabled={items.length < 8}
              className="px-4 py-2 text-sm text-[#f57c00] border border-[#dadce0] rounded-full hover:bg-[#fef7e0] disabled:opacity-40 transition-colors">Next →</button>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
