"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { getThemeAnalyticsSummary, getVersionHistory } from "@/lib/themes/engine";
import { THEME_CATEGORIES } from "@/lib/themes/calendar";

interface Bar { label: string; emoji: string; value: number; max: number; color: string }
function Bar({ label, emoji, value, max, color }: Bar) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-base w-5 shrink-0">{emoji}</span>
      <span className="text-xs text-[#5f6368] w-28 truncate">{label}</span>
      <div className="flex-1 bg-[#f8f9fa] rounded-full h-2 overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${max > 0 ? (value / max) * 100 : 0}%`, background: color }} />
      </div>
      <span className="text-xs text-[#9aa0a6] w-12 text-right">{value.toLocaleString()}</span>
    </div>
  );
}

export default function ThemeAnalyticsPage() {
  const [summary, setSummary] = useState<any[]>([]);
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    setSummary(getThemeAnalyticsSummary());
    setHistory(getVersionHistory().slice(0, 20));
  }, []);

  const maxViews = summary[0]?.totalViews || 1;
  const totalViews = summary.reduce((a, b) => a + b.totalViews, 0);
  const totalClicks = summary.reduce((a, b) => a + b.totalClicks, 0);

  const COLORS = ["#1a73e8", "#ea4335", "#fbbc04", "#34a853", "#9b59b6", "#e67e22", "#00bcd4", "#795548", "#607d8b"];

  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-lg font-bold text-[#202124]">Theme Analytics</h1>
          <p className="text-xs text-[#9aa0a6]">Impressions, clicks, and engagement per theme</p>
        </div>
        <Link href="/admin/themes" className="text-xs text-[#1a73e8] hover:underline">← Back</Link>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: "Total Impressions", value: totalViews.toLocaleString(), icon: "👁", color: "#1a73e8" },
          { label: "Total Clicks", value: totalClicks.toLocaleString(), icon: "👆", color: "#34a853" },
          { label: "Themes Shown", value: summary.length, icon: "🎨", color: "#fbbc04" },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-[#e8eaed] p-4">
            <div className="text-xl mb-1">{s.icon}</div>
            <p className="text-xl font-bold text-[#202124]">{s.value}</p>
            <p className="text-[10px] text-[#9aa0a6]">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5">
        {/* Top themes by views */}
        <div className="bg-white rounded-xl border border-[#e8eaed] p-4">
          <p className="text-sm font-semibold text-[#202124] mb-4">Top Themes by Views</p>
          {summary.length === 0
            ? <p className="text-xs text-[#9aa0a6]">No impression data yet — analytics are tracked in this browser</p>
            : (
              <div className="space-y-2.5">
                {summary.slice(0, 8).map((s, i) => (
                  <Bar key={s.themeId} label={s.name} emoji="🎨" value={s.totalViews} max={maxViews} color={COLORS[i % COLORS.length]} />
                ))}
              </div>
            )}
        </div>

        {/* Category breakdown */}
        <div className="bg-white rounded-xl border border-[#e8eaed] p-4">
          <p className="text-sm font-semibold text-[#202124] mb-4">Themes by Category</p>
          <div className="space-y-2">
            {THEME_CATEGORIES.map((c, i) => (
              <div key={c.id} className="flex items-center gap-3">
                <span className="text-base w-5">{c.emoji}</span>
                <span className="text-xs text-[#5f6368] flex-1">{c.label}</span>
                <div className="w-24 bg-[#f8f9fa] rounded-full h-2 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${(c.count / Math.max(...THEME_CATEGORIES.map(x => x.count))) * 100}%`, background: COLORS[i % COLORS.length] }} />
                </div>
                <span className="text-xs text-[#9aa0a6] w-6 text-right">{c.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Version history */}
      <div className="bg-white rounded-xl border border-[#e8eaed]">
        <div className="px-4 py-3 border-b border-[#e8eaed]">
          <p className="text-sm font-semibold text-[#202124]">Theme History (Recent)</p>
        </div>
        {history.length === 0
          ? <p className="text-xs text-[#9aa0a6] px-4 py-6 text-center">No history yet</p>
          : (
            <div className="divide-y divide-[#f1f3f4] max-h-64 overflow-y-auto">
              {history.map((h, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-2.5">
                  <span className="text-sm shrink-0">{h.theme?.emoji || "❓"}</span>
                  <span className="text-xs text-[#202124] flex-1">{h.theme?.name || h.themeId}</span>
                  <span className="text-[10px] text-[#9aa0a6]">{new Date(h.ts).toLocaleString()}</span>
                </div>
              ))}
            </div>
          )}
      </div>
    </div>
  );
}
