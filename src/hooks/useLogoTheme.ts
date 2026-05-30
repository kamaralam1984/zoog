"use client";
import { useState, useEffect } from "react";
import { LogoTheme, getActiveTheme, getThemeById } from "@/lib/logo-themes";

const OVERRIDE_KEY = "zoogel_logo_override";
const ANALYTICS_KEY = "zoogel_logo_analytics";

export function useLogoTheme() {
  const [theme, setTheme] = useState<LogoTheme | null>(null);
  const [override, setOverride] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(OVERRIDE_KEY);
    if (stored) {
      const t = getThemeById(stored);
      if (t) {
        setOverride(stored);
        setTheme(t);
        trackImpression(t.id);
        return;
      }
    }
    const auto = getActiveTheme();
    setTheme(auto);
    if (auto) trackImpression(auto.id);
  }, []);

  const activateTheme = (id: string | null) => {
    if (id === null) {
      localStorage.removeItem(OVERRIDE_KEY);
      setOverride(null);
      const auto = getActiveTheme();
      setTheme(auto);
      if (auto) trackImpression(auto.id);
    } else {
      localStorage.setItem(OVERRIDE_KEY, id);
      setOverride(id);
      const t = getThemeById(id);
      if (t) { setTheme(t); trackImpression(t.id); }
    }
  };

  return { theme, override, activateTheme };
}

function trackImpression(themeId: string) {
  try {
    const raw = localStorage.getItem(ANALYTICS_KEY);
    const data: Record<string, number> = raw ? JSON.parse(raw) : {};
    data[themeId] = (data[themeId] || 0) + 1;
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(data));
  } catch {}
}

export function readAnalytics(): Record<string, number> {
  try {
    const raw = localStorage.getItem(ANALYTICS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
