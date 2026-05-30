"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { THEME_CALENDAR, getThemesForDate, THEME_CATEGORIES, searchThemes } from "@/lib/themes/calendar";
import { ZoogelTheme } from "@/lib/themes/types";
import { useThemeEngine } from "@/hooks/useThemeEngine";
import { getThemeAnalyticsSummary, getAIThemeSuggestions } from "@/lib/themes/engine";

function MiniColors({ colors }: { colors: string[] }) {
  const L = ["Z","O","O","G","E","L"];
  return (
    <div className="flex gap-0.5">
      {colors.map((c, i) => (
        <span key={i} className="text-[10px] font-black" style={{ color: c }}>{L[i]}</span>
      ))}
    </div>
  );
}

function ThemeCard({ theme, isActive, onActivate, onReset }: {
  theme: ZoogelTheme; isActive: boolean;
  onActivate: () => void; onReset: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl border p-3.5 transition-all ${isActive ? "border-[#1a73e8] bg-[#e8f0fe] shadow-md" : "border-[#e8eaed] bg-white hover:border-[#1a73e8]/40 hover:shadow-sm"}`}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <span className="text-lg">{theme.emoji}</span>
          <div>
            <p className="text-xs font-semibold text-[#202124] leading-tight">{theme.name}</p>
            <p className="text-[10px] text-[#9aa0a6] capitalize">{theme.category.replace("_", " ")}</p>
          </div>
        </div>
        {isActive && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#1a73e8] text-white">ACTIVE</span>}
      </div>
      <div className="bg-[#f8f9fa] rounded-lg p-2 mb-2 flex items-center justify-between">
        <MiniColors colors={theme.colors} />
        <div className="flex gap-0.5">{theme.animation.particleEmojis?.slice(0, 3).map((p, i) => <span key={i} className="text-xs">{p}</span>)}</div>
      </div>
      <div className="flex gap-1.5 mb-2">
        {theme.colors.map((c, i) => (
          <div key={i} className="w-4 h-4 rounded-full border border-white shadow-sm" style={{ background: c }} />
        ))}
      </div>
      <p className="text-[10px] text-[#9aa0a6] mb-2 leading-tight">{theme.tagline}</p>
      {isActive ? (
        <button onClick={onReset} className="w-full py-1 rounded-lg text-[10px] font-medium border border-[#1a73e8] text-[#1a73e8] hover:bg-[#1a73e8] hover:text-white transition-colors">
          Reset to Auto
        </button>
      ) : (
        <button onClick={onActivate} className="w-full py-1 rounded-lg text-[10px] font-medium bg-[#f8f9fa] text-[#5f6368] border border-[#e8eaed] hover:bg-[#1a73e8] hover:text-white hover:border-[#1a73e8] transition-colors">
          Activate
        </button>
      )}
    </motion.div>
  );
}

export default function ThemesDashboard() {
  const { theme, override, activate } = useThemeEngine();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [analytics, setAnalytics] = useState<any[]>([]);
  const [suggestions, setSuggestions] = useState<ZoogelTheme[]>([]);

  useEffect(() => {
    setAnalytics(getThemeAnalyticsSummary());
    setSuggestions(getAIThemeSuggestions());
  }, []);

  const filtered = (search
    ? searchThemes(search)
    : THEME_CALENDAR.filter(t => category === "all" || t.category === category)
  ).filter(t => t.isActive);

  const today = getThemesForDate();

  return (
    <div className="p-6 max-w-7xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[#202124]">Dynamic Daily Logo Engine</h1>
          <p className="text-xs text-[#9aa0a6]">{THEME_CALENDAR.length} themes · Auto-rotation · AI-powered scheduling</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/themes/calendar" className="px-3 py-1.5 text-xs border border-[#e8eaed] rounded-lg text-[#5f6368] hover:bg-[#f8f9fa]">📅 Calendar</Link>
          <Link href="/admin/themes/scheduler" className="px-3 py-1.5 text-xs border border-[#e8eaed] rounded-lg text-[#5f6368] hover:bg-[#f8f9fa]">⏰ Scheduler</Link>
          <Link href="/admin/themes/analytics" className="px-3 py-1.5 text-xs border border-[#e8eaed] rounded-lg text-[#5f6368] hover:bg-[#f8f9fa]">📊 Analytics</Link>
          {override && <button onClick={() => activate(null)} className="px-3 py-1.5 text-xs bg-[#ea4335] text-white rounded-lg hover:bg-[#c62828]">Clear Override</button>}
        </div>
      </div>

      {/* Status row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <div className="bg-white rounded-xl border border-[#e8eaed] p-4">
          <p className="text-[10px] text-[#9aa0a6] mb-1">Active Today</p>
          <p className="text-lg font-bold text-[#202124]">{theme?.emoji} {theme?.name || "Default"}</p>
          <p className="text-[10px] text-[#9aa0a6]">{override ? "Manual override" : today.length > 0 ? "Auto-scheduled" : "Default"}</p>
        </div>
        <div className="bg-white rounded-xl border border-[#e8eaed] p-4">
          <p className="text-[10px] text-[#9aa0a6] mb-1">Total Themes</p>
          <p className="text-2xl font-bold text-[#1a73e8]">{THEME_CALENDAR.length}</p>
          <p className="text-[10px] text-[#9aa0a6]">across 9 categories</p>
        </div>
        <div className="bg-white rounded-xl border border-[#e8eaed] p-4">
          <p className="text-[10px] text-[#9aa0a6] mb-1">Themes Today</p>
          <p className="text-2xl font-bold text-[#34a853]">{today.length}</p>
          <p className="text-[10px] text-[#9aa0a6]">{today.map(t => t.emoji).join(" ")}</p>
        </div>
        <div className="bg-white rounded-xl border border-[#e8eaed] p-4">
          <p className="text-[10px] text-[#9aa0a6] mb-1">Coming Soon</p>
          <p className="text-2xl font-bold text-[#fbbc04]">{suggestions.length}</p>
          <p className="text-[10px] text-[#9aa0a6]">in next 14 days</p>
        </div>
      </div>

      {/* AI Suggestions */}
      {suggestions.length > 0 && (
        <div className="bg-gradient-to-r from-[#e8f0fe] to-[#f8f9fa] rounded-xl border border-[#1a73e8]/20 p-4 mb-5">
          <p className="text-xs font-semibold text-[#1a73e8] mb-2">🤖 AI Suggestions — Upcoming in 14 Days</p>
          <div className="flex gap-2 flex-wrap">
            {suggestions.map(s => (
              <div key={s.id} className="bg-white rounded-lg px-2 py-1 border border-[#e8eaed] text-xs text-[#202124] flex items-center gap-1">
                <span>{s.emoji}</span><span>{s.name}</span>
                <button onClick={() => activate(s.id)} className="ml-1 text-[10px] text-[#1a73e8] hover:underline">Preview</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category filters + search */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <button onClick={() => setCategory("all")} className={`px-3 py-1 rounded-lg text-[10px] font-medium transition-colors ${category === "all" ? "bg-[#202124] text-white" : "bg-[#f8f9fa] text-[#5f6368] hover:bg-[#e8eaed]"}`}>
          All ({THEME_CALENDAR.length})
        </button>
        {THEME_CATEGORIES.map(c => (
          <button key={c.id} onClick={() => setCategory(c.id)}
            className={`px-3 py-1 rounded-lg text-[10px] font-medium transition-colors ${category === c.id ? "bg-[#202124] text-white" : "bg-[#f8f9fa] text-[#5f6368] hover:bg-[#e8eaed]"}`}>
            {c.emoji} {c.label} ({c.count})
          </button>
        ))}
        <input
          className="ml-auto border border-[#e8eaed] rounded-lg px-3 py-1 text-[10px] outline-none focus:border-[#1a73e8] w-44"
          placeholder="Search themes..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Theme grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
        {filtered.map(t => (
          <ThemeCard key={t.id} theme={t} isActive={theme?.id === t.id}
            onActivate={() => activate(t.id)} onReset={() => activate(null)} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-sm text-[#9aa0a6]">No themes match "{search}"</div>
      )}
    </div>
  );
}
