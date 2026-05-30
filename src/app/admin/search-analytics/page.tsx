"use client";
import { useState, useEffect } from "react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
const SEARCH_HISTORY_KEY = "zoogel_search_history";

interface BarProps { label: string; value: number; max: number; color: string }
function Bar({ label, value, max, color }: BarProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-[#5f6368] w-32 truncate text-right">{label}</span>
      <div className="flex-1 bg-[#f8f9fa] rounded-full h-2.5 overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${(value / max) * 100}%`, background: color }} />
      </div>
      <span className="text-xs text-[#9aa0a6] w-8 text-right">{value}</span>
    </div>
  );
}

export default function SearchAnalyticsAdmin() {
  const [history, setHistory] = useState<{ q: string; type: string; ts: number }[]>([]);
  const [topQueries, setTopQueries] = useState<{ q: string; count: number }[]>([]);
  const [typeBreakdown, setTypeBreakdown] = useState<{ type: string; count: number }[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SEARCH_HISTORY_KEY);
      const entries: { q: string; type: string; ts: number }[] = raw ? JSON.parse(raw) : [];
      setHistory(entries.slice(-100).reverse());

      // Top queries
      const qMap: Record<string, number> = {};
      const tMap: Record<string, number> = {};
      entries.forEach(e => {
        qMap[e.q] = (qMap[e.q] || 0) + 1;
        tMap[e.type || "web"] = (tMap[e.type || "web"] || 0) + 1;
      });
      setTopQueries(Object.entries(qMap).map(([q, c]) => ({ q, count: c })).sort((a, b) => b.count - a.count).slice(0, 10));
      setTypeBreakdown(Object.entries(tMap).map(([type, count]) => ({ type, count })).sort((a, b) => b.count - a.count));
    } catch {}
  }, []);

  const maxCount = topQueries[0]?.count || 1;
  const maxType = typeBreakdown[0]?.count || 1;
  const TYPE_COLORS: Record<string, string> = {
    web: "#1a73e8", news: "#ea4335", images: "#fbbc04", research: "#34a853",
    code: "#9b59b6", jobs: "#e67e22", business: "#1a73e8", startups: "#ea4335",
  };

  return (
    <div className="p-6 max-w-5xl">
      <div className="mb-5">
        <h1 className="text-lg font-bold text-[#202124]">Search Analytics</h1>
        <p className="text-xs text-[#9aa0a6]">{history.length} searches tracked in this browser session</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        {/* Top queries */}
        <div className="bg-white rounded-xl border border-[#e8eaed] p-4">
          <p className="text-sm font-semibold text-[#202124] mb-4">Top Queries</p>
          {topQueries.length === 0
            ? <p className="text-xs text-[#9aa0a6]">No searches yet — searches from ZSearch are tracked here</p>
            : <div className="space-y-2">{topQueries.map(({ q, count }) => (
              <Bar key={q} label={q} value={count} max={maxCount} color="#1a73e8" />
            ))}</div>
          }
        </div>

        {/* Category breakdown */}
        <div className="bg-white rounded-xl border border-[#e8eaed] p-4">
          <p className="text-sm font-semibold text-[#202124] mb-4">By Category</p>
          {typeBreakdown.length === 0
            ? <p className="text-xs text-[#9aa0a6]">No category data yet</p>
            : <div className="space-y-2">{typeBreakdown.map(({ type, count }) => (
              <Bar key={type} label={type} value={count} max={maxType} color={TYPE_COLORS[type] || "#9aa0a6"} />
            ))}</div>
          }
        </div>
      </div>

      {/* Recent searches */}
      <div className="bg-white rounded-xl border border-[#e8eaed] p-4">
        <p className="text-sm font-semibold text-[#202124] mb-3">Recent Searches</p>
        {history.length === 0
          ? <p className="text-xs text-[#9aa0a6]">No search history found</p>
          : (
            <div className="space-y-1.5 max-h-64 overflow-y-auto">
              {history.map((h, i) => (
                <div key={i} className="flex items-center gap-3 text-xs">
                  <span className="text-[#9aa0a6] shrink-0">{new Date(h.ts).toLocaleTimeString()}</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-medium" style={{ background: (TYPE_COLORS[h.type] || "#9aa0a6") + "18", color: TYPE_COLORS[h.type] || "#9aa0a6" }}>{h.type || "web"}</span>
                  <span className="text-[#202124] flex-1 truncate">{h.q}</span>
                </div>
              ))}
            </div>
          )}
      </div>
    </div>
  );
}
