"use client";
import { useState, useEffect, useCallback } from "react";
import { ZoogelTheme } from "@/lib/themes/types";
import {
  resolveCurrentTheme, getManualOverride, setManualOverride,
  recordImpression, recordClick, getAIThemeSuggestions,
  getVersionHistory, addToVersionHistory,
} from "@/lib/themes/engine";
import { getThemeById, getThemesForDate } from "@/lib/themes/calendar";

export function useThemeEngine() {
  const [theme, setTheme] = useState<ZoogelTheme | null>(null);
  const [todayThemes, setTodayThemes] = useState<ZoogelTheme[]>([]);
  const [override, setOverrideState] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<ZoogelTheme[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const now = new Date();
    const resolved = resolveCurrentTheme(now);
    const override = getManualOverride();
    const today = getThemesForDate(now);
    const sugg = getAIThemeSuggestions(now);

    setTheme(resolved);
    setTodayThemes(today);
    setOverrideState(override);
    setSuggestions(sugg);

    if (resolved) {
      recordImpression(resolved.id);
      addToVersionHistory(resolved.id);
    }
  }, []);

  const activate = useCallback((themeId: string | null) => {
    setManualOverride(themeId);
    setOverrideState(themeId);
    if (themeId) {
      const t = getThemeById(themeId);
      setTheme(t || null);
      if (t) { recordImpression(t.id); addToVersionHistory(t.id); }
    } else {
      const auto = resolveCurrentTheme(new Date());
      setTheme(auto);
      if (auto) { recordImpression(auto.id); addToVersionHistory(auto.id); }
    }
  }, []);

  const trackClick = useCallback(() => {
    if (theme) recordClick(theme.id);
  }, [theme]);

  return { theme, todayThemes, override, suggestions, mounted, activate, trackClick };
}
