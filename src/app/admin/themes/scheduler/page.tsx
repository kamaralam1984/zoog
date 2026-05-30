"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { THEME_CALENDAR } from "@/lib/themes/calendar";
import { getSchedule, scheduleTheme, removeScheduledTheme, formatDate, getAIThemeSuggestions } from "@/lib/themes/engine";
import { ZoogelTheme } from "@/lib/themes/types";

export default function SchedulerPage() {
  const [entries, setEntries] = useState<any[]>([]);
  const [suggestions, setSuggestions] = useState<ZoogelTheme[]>([]);
  const [date, setDate] = useState(formatDate(new Date()));
  const [themeId, setThemeId] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setEntries(getSchedule().sort((a, b) => a.date.localeCompare(b.date)));
    setSuggestions(getAIThemeSuggestions());
  }, []);

  const handleAdd = () => {
    if (!date || !themeId) return;
    scheduleTheme(new Date(date + "T00:00:00"), themeId, "admin");
    setEntries(getSchedule().sort((a, b) => a.date.localeCompare(b.date)));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    setDate(formatDate(new Date()));
    setThemeId("");
  };

  const handleRemove = (dateStr: string) => {
    const d = new Date(dateStr + "T00:00:00");
    removeScheduledTheme(d);
    setEntries(getSchedule().sort((a, b) => a.date.localeCompare(b.date)));
  };

  return (
    <div className="p-6 max-w-4xl">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-lg font-bold text-[#202124]">Theme Scheduler</h1>
          <p className="text-xs text-[#9aa0a6]">Schedule themes for specific dates — manual overrides the auto-calendar</p>
        </div>
        <Link href="/admin/themes" className="text-xs text-[#1a73e8] hover:underline">← Back</Link>
      </div>

      {/* Add entry */}
      <div className="bg-white rounded-xl border border-[#e8eaed] p-5 mb-5">
        <p className="text-sm font-semibold text-[#202124] mb-3">Schedule a Theme</p>
        <div className="flex gap-3 flex-wrap">
          <div>
            <label className="text-[10px] text-[#9aa0a6] block mb-1">Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)}
              className="border border-[#e8eaed] rounded-lg px-3 py-1.5 text-xs outline-none focus:border-[#1a73e8]" />
          </div>
          <div className="flex-1 min-w-48">
            <label className="text-[10px] text-[#9aa0a6] block mb-1">Theme</label>
            <select value={themeId} onChange={e => setThemeId(e.target.value)}
              className="w-full border border-[#e8eaed] rounded-lg px-3 py-1.5 text-xs outline-none bg-white focus:border-[#1a73e8]">
              <option value="">— Select theme —</option>
              {THEME_CALENDAR.map(t => (
                <option key={t.id} value={t.id}>{t.emoji} {t.name}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button onClick={handleAdd} disabled={!date || !themeId}
              className="px-4 py-1.5 bg-[#1a73e8] text-white text-xs font-medium rounded-lg hover:bg-[#1557b0] disabled:opacity-40 transition-colors">
              {saved ? "✓ Scheduled" : "Schedule"}
            </button>
          </div>
        </div>
      </div>

      {/* AI Suggestions quick-schedule */}
      {suggestions.length > 0 && (
        <div className="bg-gradient-to-r from-[#e8f0fe] to-[#f8f9fa] rounded-xl border border-[#1a73e8]/20 p-4 mb-5">
          <p className="text-xs font-semibold text-[#1a73e8] mb-2">🤖 AI Recommended — Auto-detected in next 14 days</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {suggestions.map(s => (
              <div key={s.id} className="bg-white rounded-lg p-2.5 border border-[#e8eaed] flex items-start gap-2">
                <span className="text-base shrink-0">{s.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-[#202124] truncate">{s.name}</p>
                  <p className="text-[10px] text-[#9aa0a6] capitalize">{s.category.replace("_", " ")}</p>
                </div>
                <span className="text-[9px] px-1 py-0.5 rounded bg-[#e6f4ea] text-[#34a853]">Auto</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Scheduled list */}
      <div className="bg-white rounded-xl border border-[#e8eaed]">
        <div className="px-4 py-3 border-b border-[#e8eaed]">
          <p className="text-sm font-semibold text-[#202124]">Scheduled Themes ({entries.length})</p>
        </div>
        {entries.length === 0
          ? <p className="text-xs text-[#9aa0a6] px-4 py-8 text-center">No manually scheduled themes — auto-calendar handles rotation</p>
          : (
            <div className="divide-y divide-[#f1f3f4]">
              {entries.map(e => {
                const t = THEME_CALENDAR.find(th => th.id === e.themeId);
                const isUpcoming = e.date >= formatDate(new Date());
                return (
                  <div key={e.date} className="flex items-center gap-3 px-4 py-3">
                    <div className="text-center shrink-0 w-14">
                      <p className="text-[10px] text-[#9aa0a6]">{e.date.split("-").slice(1).join("/")}</p>
                    </div>
                    <span className="text-lg shrink-0">{t?.emoji || "❓"}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[#202124]">{t?.name || e.themeId}</p>
                      <p className="text-[10px] text-[#9aa0a6]">{t?.tagline}</p>
                    </div>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${isUpcoming ? "bg-[#e6f4ea] text-[#34a853]" : "bg-[#f8f9fa] text-[#9aa0a6]"}`}>
                      {isUpcoming ? "Upcoming" : "Past"}
                    </span>
                    <span className="text-[10px] text-[#9aa0a6]">Manual</span>
                    <button onClick={() => handleRemove(e.date)} className="text-[10px] text-[#ea4335] hover:underline shrink-0">Remove</button>
                  </div>
                );
              })}
            </div>
          )}
      </div>
    </div>
  );
}
