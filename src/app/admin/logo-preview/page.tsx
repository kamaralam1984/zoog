"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LOGO_THEMES, DEFAULT_COLORS, getActiveTheme, LogoTheme } from "@/lib/logo-themes";
import { useLogoTheme, readAnalytics } from "@/hooks/useLogoTheme";

const LETTERS = ["Z", "O", "O", "G", "E", "L"];

function MiniLogo({ colors }: { colors: string[] }) {
  return (
    <div className="flex items-center gap-0.5">
      {LETTERS.map((l, i) => (
        <span
          key={i}
          className="font-black leading-none"
          style={{ color: colors[i], fontSize: "1.4rem" }}
        >
          {l}
        </span>
      ))}
    </div>
  );
}

function ThemeCard({
  theme,
  isActive,
  isAuto,
  impressions,
  onActivate,
  onReset,
}: {
  theme: LogoTheme;
  isActive: boolean;
  isAuto: boolean;
  impressions: number;
  onActivate: () => void;
  onReset: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl border p-4 transition-all ${
        isActive
          ? "border-[#1a73e8] bg-[#e8f0fe] shadow-md"
          : "border-[#e8eaed] bg-white hover:border-[#1a73e8]/40 hover:shadow-sm"
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="text-xl">{theme.emoji}</span>
            <span className="font-semibold text-sm text-[#202124]">{theme.name}</span>
            {isActive && (
              <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-[#1a73e8] text-white">
                {isAuto ? "AUTO" : "MANUAL"}
              </span>
            )}
          </div>
          <p className="text-[11px] text-[#9aa0a6]">{theme.description}</p>
        </div>
        {impressions > 0 && (
          <span className="text-[10px] text-[#9aa0a6] bg-[#f8f9fa] px-1.5 py-0.5 rounded-full border border-[#e8eaed]">
            👁 {impressions}
          </span>
        )}
      </div>

      {/* Mini logo preview */}
      <div className="bg-[#f8f9fa] rounded-lg py-3 px-4 mb-3 flex items-center justify-between">
        <MiniLogo colors={theme.colors} />
        <div className="flex gap-1">
          {theme.particles.slice(0, 3).map((p, i) => (
            <span key={i} className="text-sm">{p}</span>
          ))}
        </div>
      </div>

      {/* Color swatches */}
      <div className="flex gap-1 mb-3">
        {theme.colors.map((c, i) => (
          <div
            key={i}
            className="w-5 h-5 rounded-full border border-white shadow-sm"
            style={{ background: c }}
            title={`${LETTERS[i]}: ${c}`}
          />
        ))}
      </div>

      {/* Date info */}
      <p className="text-[10px] text-[#9aa0a6] mb-3">
        {theme.dates.length > 0
          ? theme.dates
              .map((d) => `${d.startMonth}/${d.startDay} – ${d.endMonth}/${d.endDay}`)
              .join(", ")
          : "Manual only"}
      </p>

      {/* Actions */}
      {isActive ? (
        <button
          onClick={onReset}
          className="w-full py-1.5 rounded-lg text-xs font-medium border border-[#1a73e8] text-[#1a73e8] hover:bg-[#1a73e8] hover:text-white transition-colors"
        >
          Reset to Auto
        </button>
      ) : (
        <button
          onClick={onActivate}
          className="w-full py-1.5 rounded-lg text-xs font-medium bg-[#f8f9fa] text-[#5f6368] border border-[#e8eaed] hover:bg-[#1a73e8] hover:text-white hover:border-[#1a73e8] transition-colors"
        >
          Activate
        </button>
      )}
    </motion.div>
  );
}

export default function LogoPreviewPage() {
  const { theme, override, activateTheme } = useLogoTheme();
  const [analytics, setAnalytics] = useState<Record<string, number>>({});
  const autoTheme = getActiveTheme();

  useEffect(() => {
    setAnalytics(readAnalytics());
  }, [theme]);

  const totalImpressions = Object.values(analytics).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Header */}
      <div className="bg-white border-b border-[#e8eaed] sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-[#5f6368] hover:text-[#202124] text-sm">← Home</Link>
            <span className="text-[#e8eaed]">|</span>
            <h1 className="text-sm font-semibold text-[#202124]">🎨 Dynamic Logo Engine</h1>
          </div>
          <div className="flex items-center gap-4 text-xs text-[#9aa0a6]">
            <span>15 themes</span>
            <span>👁 {totalImpressions} total impressions</span>
            {override && (
              <button
                onClick={() => activateTheme(null)}
                className="text-[#ea4335] hover:underline font-medium"
              >
                Clear override
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-6">
        {/* Status bar */}
        <div className="bg-white rounded-xl border border-[#e8eaed] p-4 mb-6 flex items-center gap-4 flex-wrap">
          <div>
            <p className="text-[11px] text-[#9aa0a6] mb-0.5">Current Logo</p>
            <MiniLogo colors={theme?.colors ?? DEFAULT_COLORS} />
          </div>
          <div className="w-px h-10 bg-[#e8eaed]" />
          <div>
            <p className="text-[11px] text-[#9aa0a6] mb-0.5">Mode</p>
            <p className="text-sm font-medium text-[#202124]">
              {override ? `Manual — ${theme?.name}` : autoTheme ? `Auto — ${autoTheme.name}` : "Default (no event)"}
            </p>
          </div>
          <div className="w-px h-10 bg-[#e8eaed]" />
          <div>
            <p className="text-[11px] text-[#9aa0a6] mb-0.5">Auto-scheduled today</p>
            <p className="text-sm font-medium text-[#202124]">
              {autoTheme ? `${autoTheme.emoji} ${autoTheme.name}` : "None"}
            </p>
          </div>
          <div className="w-px h-10 bg-[#e8eaed]" />
          <div>
            <p className="text-[11px] text-[#9aa0a6] mb-0.5">Analytics</p>
            <p className="text-sm font-medium text-[#202124]">{totalImpressions} impressions tracked</p>
          </div>
        </div>

        {/* Theme grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {LOGO_THEMES.map((t) => {
            const isActive = theme?.id === t.id;
            const isAuto = isActive && !override;
            return (
              <ThemeCard
                key={t.id}
                theme={t}
                isActive={isActive}
                isAuto={isAuto}
                impressions={analytics[t.id] || 0}
                onActivate={() => activateTheme(t.id)}
                onReset={() => activateTheme(null)}
              />
            );
          })}
        </div>

        {/* Analytics breakdown */}
        {totalImpressions > 0 && (
          <div className="mt-6 bg-white rounded-xl border border-[#e8eaed] p-5">
            <h2 className="text-sm font-semibold text-[#202124] mb-4">Theme Analytics</h2>
            <div className="space-y-2">
              {LOGO_THEMES.filter((t) => analytics[t.id] > 0)
                .sort((a, b) => (analytics[b.id] || 0) - (analytics[a.id] || 0))
                .map((t) => {
                  const pct = Math.round(((analytics[t.id] || 0) / totalImpressions) * 100);
                  return (
                    <div key={t.id} className="flex items-center gap-3">
                      <span className="text-sm w-5">{t.emoji}</span>
                      <span className="text-xs text-[#5f6368] w-32 truncate">{t.name}</span>
                      <div className="flex-1 bg-[#f8f9fa] rounded-full h-2 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#1a73e8]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-xs text-[#9aa0a6] w-16 text-right">
                        {analytics[t.id]} ({pct}%)
                      </span>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
