"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, TrendingUp, Globe, Flame, Loader2, RefreshCw } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import api from "@/lib/api";

const CATEGORIES = ["All", "Technology", "India", "World", "Business", "Finance", "Startups", "Sports", "Science"];

export default function ZNewsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchNews = async (cat?: string) => {
    setLoading(true);
    try {
      const data: any = await api.rss.getAll(cat === "All" ? undefined : cat);
      setNews(data.items || []);
    } catch {
      setNews([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { fetchNews(activeCategory); }, [activeCategory]);

  const refresh = () => { setRefreshing(true); fetchNews(activeCategory); };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="bg-gradient-to-r from-[#ea4335] to-[#c5221f] py-10 px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3"><Globe size={32}/> ZNews</h1>
            <p className="text-red-100 mt-1 text-sm">Live news from TechCrunch, BBC, Reuters, YourStory, Inc42 & more</p>
          </div>
          <button onClick={refresh} disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2 bg-white/20 text-white rounded-full text-sm hover:bg-white/30 transition-colors">
            <RefreshCw size={14} className={refreshing ? "animate-spin" : ""}/> Refresh
          </button>
        </div>
      </div>

      <div className="border-b border-[#dadce0] bg-white sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 flex gap-1 overflow-x-auto py-3">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat ? "bg-[#ea4335] text-white" : "text-[#5f6368] hover:bg-[#f1f3f4]"
              }`}>{cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 max-w-5xl mx-auto w-full px-6 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={32} className="animate-spin text-[#ea4335]"/>
          </div>
        ) : news.length === 0 ? (
          <div className="text-center py-20 text-[#5f6368]">No news available right now. Try refreshing.</div>
        ) : (
          <>
            {/* Featured */}
            {news[0] && (
              <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}
                className="mb-8 p-6 bg-gradient-to-br from-[#e8f0fe] to-white rounded-2xl border border-[#dadce0]">
                <div className="flex items-center gap-2 mb-2">
                  <Flame size={14} className="text-[#ea4335]"/>
                  <span className="text-xs font-medium text-[#ea4335] uppercase tracking-wide">{news[0].category}</span>
                  <span className="text-xs text-[#9aa0a6]">• {news[0].source}</span>
                </div>
                <Link href={news[0].link || "#"} target="_blank">
                  <h2 className="text-2xl font-bold text-[#202124] hover:text-[#1a73e8] transition-colors cursor-pointer leading-snug mb-3">
                    {news[0].title}
                  </h2>
                </Link>
                {news[0].description && (
                  <p className="text-sm text-[#5f6368] leading-relaxed mb-3 line-clamp-3">{news[0].description}</p>
                )}
                <div className="flex items-center gap-3 text-xs text-[#9aa0a6]">
                  <span className="flex items-center gap-1"><Clock size={10}/> {news[0].pubDate ? new Date(news[0].pubDate).toLocaleString() : "Recently"}</span>
                </div>
              </motion.div>
            )}

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {news.slice(1).map((item: any, i: number) => (
                <motion.article key={i} initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:i*0.04}}
                  className="bg-white rounded-xl border border-[#f1f3f4] overflow-hidden hover:shadow-md hover:border-[#dadce0] transition-all group">
                  <div className="h-24 bg-gradient-to-br from-[#f8f9fa] to-[#e8f0fe]/50 flex items-center justify-center">
                    <Globe size={32} className="text-[#dadce0]"/>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-medium text-[#1a73e8] uppercase truncate">{item.category}</span>
                      <span className="text-xs text-[#9aa0a6] truncate">• {item.source}</span>
                    </div>
                    <Link href={item.link || "#"} target="_blank">
                      <h3 className="text-sm font-semibold text-[#202124] group-hover:text-[#1a73e8] transition-colors leading-snug line-clamp-3 cursor-pointer">
                        {item.title}
                      </h3>
                    </Link>
                    <div className="flex items-center gap-2 mt-3 text-xs text-[#9aa0a6]">
                      <Clock size={10}/>
                      <span>{item.pubDate ? new Date(item.pubDate).toLocaleDateString() : "Recently"}</span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}
