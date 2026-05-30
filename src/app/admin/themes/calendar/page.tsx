"use client";
import { useState } from "react";
import Link from "next/link";
import { generateMonthCalendar, scheduleTheme, removeScheduledTheme, formatDate } from "@/lib/themes/engine";
import { THEME_CALENDAR } from "@/lib/themes/calendar";
import { useThemeEngine } from "@/hooks/useThemeEngine";

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS_OF_WEEK = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

export default function ThemeCalendarPage() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [selected, setSelected] = useState<{ date: string; themes: any[] } | null>(null);
  const [pickTheme, setPickTheme] = useState(false);
  const { activate } = useThemeEngine();

  const calendar = generateMonthCalendar(year, month);
  const firstDay = new Date(year, month - 1, 1).getDay();
  const blanks = Array(firstDay).fill(null);

  const prevMonth = () => { if (month === 1) { setMonth(12); setYear(y => y - 1); } else setMonth(m => m - 1); };
  const nextMonth = () => { if (month === 12) { setMonth(1); setYear(y => y + 1); } else setMonth(m => m + 1); };

  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-lg font-bold text-[#202124]">365-Day Theme Calendar</h1>
          <p className="text-xs text-[#9aa0a6]">Auto-schedule + manual override for any date</p>
        </div>
        <Link href="/admin/themes" className="text-xs text-[#1a73e8] hover:underline">← Back to Themes</Link>
      </div>

      {/* Month nav */}
      <div className="bg-white rounded-xl border border-[#e8eaed] p-4 mb-4">
        <div className="flex items-center justify-between mb-4">
          <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-[#f8f9fa] text-[#5f6368] text-lg">‹</button>
          <h2 className="text-base font-bold text-[#202124]">{MONTHS[month - 1]} {year}</h2>
          <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-[#f8f9fa] text-[#5f6368] text-lg">›</button>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 mb-1">
          {DAYS_OF_WEEK.map(d => (
            <div key={d} className="text-center text-[10px] font-semibold text-[#9aa0a6] py-1">{d}</div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {blanks.map((_, i) => <div key={`b${i}`} />)}
          {calendar.map(cell => {
            const topTheme = cell.themes[0];
            return (
              <button key={cell.day} onClick={() => setSelected(cell)}
                className={`relative rounded-lg p-1.5 min-h-[52px] text-left transition-all border ${
                  cell.isToday ? "border-[#1a73e8] bg-[#e8f0fe]" :
                  cell.themes.length > 0 ? "border-[#e8eaed] hover:border-[#1a73e8]/40 bg-white hover:bg-[#f8f9fa]" :
                  "border-[#f1f3f4] hover:bg-[#f8f9fa] bg-white"
                }`}>
                <div className={`text-xs font-semibold mb-0.5 ${cell.isToday ? "text-[#1a73e8]" : "text-[#202124]"}`}>
                  {cell.day}
                </div>
                {topTheme && (
                  <div className="text-[10px] leading-tight truncate" style={{ color: topTheme.accentColor }}>
                    {topTheme.emoji} {topTheme.name.split(" ")[0]}
                  </div>
                )}
                {cell.themes.length > 1 && (
                  <div className="text-[9px] text-[#9aa0a6]">+{cell.themes.length - 1} more</div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected day detail */}
      {selected && (
        <div className="bg-white rounded-xl border border-[#e8eaed] p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-[#202124]">{selected.date}</h3>
            <div className="flex gap-2">
              <button onClick={() => setPickTheme(true)} className="text-xs bg-[#1a73e8] text-white px-3 py-1 rounded-lg hover:bg-[#1557b0]">
                + Schedule Theme
              </button>
              <button onClick={() => setSelected(null)} className="text-xs text-[#9aa0a6] hover:text-[#202124]">✕</button>
            </div>
          </div>
          {selected.themes.length === 0
            ? <p className="text-xs text-[#9aa0a6]">No themes scheduled for this date — add one manually</p>
            : (
              <div className="space-y-2">
                {selected.themes.map(t => (
                  <div key={t.id} className="flex items-center gap-3 py-2 border-b border-[#f1f3f4] last:border-0">
                    <span className="text-lg">{t.emoji}</span>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-[#202124]">{t.name}</p>
                      <p className="text-[10px] text-[#9aa0a6]">{t.tagline}</p>
                    </div>
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[#e8f0fe] text-[#1a73e8]">P{t.priority}</span>
                    <button onClick={() => activate(t.id)} className="text-[10px] text-[#1a73e8] hover:underline">Activate</button>
                  </div>
                ))}
              </div>
            )}

          {pickTheme && (
            <div className="mt-3 border-t border-[#e8eaed] pt-3">
              <p className="text-xs font-medium text-[#202124] mb-2">Select theme to schedule:</p>
              <div className="grid grid-cols-4 gap-1.5 max-h-48 overflow-y-auto">
                {THEME_CALENDAR.map(t => (
                  <button key={t.id} onClick={() => {
                    scheduleTheme(new Date(selected.date), t.id, "admin");
                    setPickTheme(false);
                    window.location.reload();
                  }}
                    className="flex items-center gap-1 px-2 py-1.5 rounded-lg border border-[#e8eaed] hover:border-[#1a73e8] hover:bg-[#e8f0fe] text-left transition-colors">
                    <span className="text-sm">{t.emoji}</span>
                    <span className="text-[10px] text-[#202124] truncate">{t.name}</span>
                  </button>
                ))}
              </div>
              <button onClick={() => setPickTheme(false)} className="mt-2 text-xs text-[#9aa0a6] hover:text-[#202124]">Cancel</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
