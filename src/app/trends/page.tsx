"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { TrendingUp, Flame, BarChart2, Loader2, RefreshCw, Globe, Flag, DollarSign, Cpu, Rocket } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import api from "@/lib/api";

type View = "trending" | "technology" | "startup" | "global" | "india" | "market";

const VIEWS: { key: View; label: string; icon: any; color: string }[] = [
  { key: "trending",   label: "Trending",   icon: Flame,       color: "#ea4335" },
  { key: "technology", label: "Technology", icon: Cpu,         color: "#1a73e8" },
  { key: "startup",    label: "Startups",   icon: Rocket,      color: "#f29900" },
  { key: "global",     label: "Global",     icon: Globe,       color: "#34a853" },
  { key: "india",      label: "India",      icon: Flag,        color: "#ff6b00" },
  { key: "market",     label: "Market",     icon: DollarSign,  color: "#00acc1" },
];

const AUTO_REFRESH_MS = 5 * 60 * 1000; // 5 minutes

export default function TrendsPage() {
  const [view, setView] = useState<View>("trending");
  const [period, setPeriod] = useState("today");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const fetchData = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true); else setLoading(true);
    try {
      let result: any;
      switch (view) {
        case "technology": result = await api.trends.technology(); break;
        case "startup":    result = await api.trends.startup(); break;
        case "global":     result = await api.trends.global(); break;
        case "india":      result = await api.trends.india(); break;
        case "market":     result = await api.trends.market(); break;
        default:           result = await api.trends.get(period);
      }
      setData(result);
      setLastUpdated(new Date());
    } catch { setData(null); }
    finally { setLoading(false); setRefreshing(false); }
  }, [view, period]);

  // Fetch on view/period change
  useEffect(() => { fetchData(); }, [fetchData]);

  // Auto-refresh every 5 minutes
  useEffect(() => {
    timerRef.current = setInterval(() => fetchData(true), AUTO_REFRESH_MS);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [fetchData]);

  const trends = data?.trends || [];
  const activeView = VIEWS.find(v => v.key === view)!;
  const Icon = activeView.icon;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-[#34a853] to-[#1e8e3e] py-10 px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <TrendingUp size={32} /> ZTrends
            </h1>
            <p className="text-green-100 mt-1 text-sm">
              Live trends from GDELT · GitHub · Exchange Rates
              {lastUpdated && <span className="ml-2 opacity-70">· Updated {lastUpdated.toLocaleTimeString()}</span>}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {view === "trending" && ["today", "week", "month"].map(p => (
              <button key={p} onClick={() => setPeriod(p)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
                  period === p ? "bg-white text-[#34a853]" : "bg-white/20 text-white hover:bg-white/30"
                }`}>{p}</button>
            ))}
            <button onClick={() => fetchData(true)} disabled={refreshing}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 text-white rounded-full text-sm hover:bg-white/30 transition-colors">
              <RefreshCw size={13} className={refreshing ? "animate-spin" : ""} /> Refresh
            </button>
          </div>
        </div>

        {/* View tabs */}
        <div className="max-w-5xl mx-auto mt-4 flex gap-2 overflow-x-auto pb-1">
          {VIEWS.map(v => {
            const VIcon = v.icon;
            return (
              <button key={v.key} onClick={() => setView(v.key)}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  view === v.key ? "bg-white text-[#34a853]" : "bg-white/15 text-white hover:bg-white/25"
                }`}>
                <VIcon size={14} /> {v.label}
              </button>
            );
          })}
        </div>
      </div>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={32} className="animate-spin text-[#34a853]" />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Main trends list */}
            <div className="lg:col-span-2">
              <h2 className="text-lg font-semibold text-[#202124] mb-4 flex items-center gap-2">
                <Icon size={18} style={{ color: activeView.color }} />
                {activeView.label} {view === "trending" ? (period === "today" ? "Today" : `This ${period}`) : "Trends"}
                <span className="ml-auto text-xs text-[#9aa0a6] font-normal">{data?.source || ""}</span>
              </h2>

              {trends.length === 0 ? (
                <p className="text-[#5f6368] py-8 text-center">No trends available. Try refreshing.</p>
              ) : (
                <div className="space-y-2">
                  {trends.map((t: any, i: number) => (
                    <Link key={i} href={t.url || `/zsearch?q=${encodeURIComponent(t.topic)}`}
                      target={t.url ? "_blank" : "_self"}
                      className="flex items-center gap-4 p-4 bg-white rounded-xl border border-[#f1f3f4] hover:border-[#dadce0] hover:shadow-sm transition-all group">
                      <span className="w-8 text-lg font-bold text-[#9aa0a6] text-center shrink-0">{t.rank || i + 1}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-[#202124] group-hover:text-[#1a73e8] transition-colors flex items-center gap-2 line-clamp-1">
                          {t.topic} {t.hot && <span>🔥</span>}
                        </p>
                        {t.searches && <p className="text-xs text-[#9aa0a6]">{t.searches} {t.source ? `· ${t.source}` : ""}</p>}
                      </div>
                      <div className="text-right shrink-0">
                        {t.change && <span className="text-xs font-medium text-[#34a853] bg-[#e6f4ea] px-2 py-0.5 rounded-full">{t.change}</span>}
                        {t.category && <p className="text-xs text-[#9aa0a6] mt-1">{t.category}</p>}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              {/* Market panel (always shown) */}
              {view === "market" && data?.forex && (
                <div className="bg-white rounded-2xl border border-[#f1f3f4] p-4">
                  <h3 className="text-sm font-semibold text-[#202124] mb-3 flex items-center gap-2">
                    <DollarSign size={15} className="text-[#00acc1]" /> Exchange Rates (USD base)
                  </h3>
                  {[["INR", "🇮🇳"], ["EUR", "🇪🇺"], ["GBP", "🇬🇧"], ["JPY", "🇯🇵"]].map(([cur, flag]) => (
                    data.forex[cur] && (
                      <div key={cur} className="flex items-center justify-between py-1.5 border-b border-[#f1f3f4] last:border-0">
                        <span className="text-sm text-[#5f6368]">{flag} {cur}</span>
                        <span className="text-sm font-semibold text-[#202124]">{data.forex[cur]}</span>
                      </div>
                    )
                  ))}
                  <p className="text-[10px] text-[#9aa0a6] mt-2">1 USD = above rates · Updated live</p>
                </div>
              )}

              {/* By Category */}
              <div className="bg-white rounded-2xl border border-[#f1f3f4] p-4">
                <h3 className="text-sm font-semibold text-[#202124] mb-3 flex items-center gap-2">
                  <BarChart2 size={15} className="text-[#1a73e8]" /> Quick Filters
                </h3>
                <div className="space-y-2">
                  {VIEWS.map(v => {
                    const VIcon = v.icon;
                    return (
                      <button key={v.key} onClick={() => setView(v.key)}
                        className={`w-full flex items-center gap-2 p-2.5 rounded-xl text-left transition-colors ${
                          view === v.key ? "bg-[#f1f3f4]" : "hover:bg-[#f8f9fa]"
                        }`}>
                        <VIcon size={14} style={{ color: v.color }} />
                        <span className="text-sm text-[#202124]">{v.label}</span>
                        {view === v.key && <span className="ml-auto text-xs text-[#9aa0a6]">active</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Auto-refresh notice */}
              <div className="bg-[#e6f4ea] rounded-xl p-3 text-xs text-[#34a853]">
                🔄 Auto-refreshes every 5 minutes · Powered by GDELT & GitHub
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
