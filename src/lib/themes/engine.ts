import { ZoogelTheme, ThemeScheduleEntry, ThemeAnalytics, DEFAULT_COLORS } from "./types";
import { THEME_CALENDAR, getThemesForDate, getThemeById } from "./calendar";

const OVERRIDE_KEY = "zoogel_theme_override";
const SCHEDULE_KEY = "zoogel_theme_schedule";
const ANALYTICS_KEY = "zoogel_theme_analytics_v2";
const VERSION_KEY = "zoogel_theme_history";

// ─── Override ─────────────────────────────────────────────────────
export function getManualOverride(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(OVERRIDE_KEY);
}

export function setManualOverride(themeId: string | null): void {
  if (typeof window === "undefined") return;
  if (themeId) localStorage.setItem(OVERRIDE_KEY, themeId);
  else localStorage.removeItem(OVERRIDE_KEY);
}

// ─── Active Theme Resolution ──────────────────────────────────────
export function resolveCurrentTheme(date: Date = new Date()): ZoogelTheme | null {
  // 1. Manual override
  const override = getManualOverride();
  if (override) {
    const theme = getThemeById(override);
    if (theme) return theme;
  }

  // 2. Scheduled override for today
  const scheduled = getScheduledThemeForDate(date);
  if (scheduled) {
    const theme = getThemeById(scheduled.themeId);
    if (theme) return theme;
  }

  // 3. Auto-detected from calendar
  const autoThemes = getThemesForDate(date);
  if (autoThemes.length > 0) return autoThemes[0];

  return null;
}

// ─── Schedule ─────────────────────────────────────────────────────
export function getSchedule(): ThemeScheduleEntry[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(SCHEDULE_KEY) || "[]");
  } catch { return []; }
}

export function getScheduledThemeForDate(date: Date): ThemeScheduleEntry | null {
  const key = formatDate(date);
  const schedule = getSchedule();
  return schedule.find(e => e.date === key) || null;
}

export function scheduleTheme(date: Date, themeId: string, approvedBy?: string): void {
  if (typeof window === "undefined") return;
  const schedule = getSchedule();
  const key = formatDate(date);
  const filtered = schedule.filter(e => e.date !== key);
  filtered.push({ date: key, themeId, isManual: true, approvedBy, createdAt: Date.now() });
  localStorage.setItem(SCHEDULE_KEY, JSON.stringify(filtered));
}

export function removeScheduledTheme(date: Date): void {
  if (typeof window === "undefined") return;
  const key = formatDate(date);
  const schedule = getSchedule().filter(e => e.date !== key);
  localStorage.setItem(SCHEDULE_KEY, JSON.stringify(schedule));
}

// ─── Analytics ────────────────────────────────────────────────────
export function recordImpression(themeId: string): void {
  if (typeof window === "undefined") return;
  const analytics = getAnalytics();
  const key = `${themeId}_${formatDate(new Date())}`;
  const existing = analytics[key] || { themeId, date: formatDate(new Date()), views: 0, clicks: 0, impressions: 0, engagementRate: 0 };
  existing.impressions += 1;
  existing.views += 1;
  analytics[key] = existing;
  try { localStorage.setItem(ANALYTICS_KEY, JSON.stringify(analytics)); } catch {}
}

export function recordClick(themeId: string): void {
  if (typeof window === "undefined") return;
  const analytics = getAnalytics();
  const key = `${themeId}_${formatDate(new Date())}`;
  const existing = analytics[key] || { themeId, date: formatDate(new Date()), views: 0, clicks: 0, impressions: 0, engagementRate: 0 };
  existing.clicks += 1;
  existing.engagementRate = existing.impressions > 0
    ? Math.round((existing.clicks / existing.impressions) * 100)
    : 0;
  analytics[key] = existing;
  try { localStorage.setItem(ANALYTICS_KEY, JSON.stringify(analytics)); } catch {}
}

export function getAnalytics(): Record<string, ThemeAnalytics> {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(localStorage.getItem(ANALYTICS_KEY) || "{}"); } catch { return {}; }
}

export function getThemeAnalyticsSummary(): { themeId: string; name: string; totalViews: number; totalClicks: number; avgEngagement: number }[] {
  const raw = getAnalytics();
  const summary: Record<string, { totalViews: number; totalClicks: number; entries: number; totalEngagement: number }> = {};
  Object.values(raw).forEach(entry => {
    if (!summary[entry.themeId]) summary[entry.themeId] = { totalViews: 0, totalClicks: 0, entries: 0, totalEngagement: 0 };
    summary[entry.themeId].totalViews += entry.views;
    summary[entry.themeId].totalClicks += entry.clicks;
    summary[entry.themeId].entries += 1;
    summary[entry.themeId].totalEngagement += entry.engagementRate;
  });
  return Object.entries(summary).map(([id, s]) => ({
    themeId: id,
    name: getThemeById(id)?.name || id,
    totalViews: s.totalViews,
    totalClicks: s.totalClicks,
    avgEngagement: s.entries > 0 ? Math.round(s.totalEngagement / s.entries) : 0,
  })).sort((a, b) => b.totalViews - a.totalViews);
}

// ─── Version History ───────────────────────────────────────────────
export function addToVersionHistory(themeId: string): void {
  if (typeof window === "undefined") return;
  try {
    const history: { themeId: string; ts: number }[] = JSON.parse(localStorage.getItem(VERSION_KEY) || "[]");
    history.unshift({ themeId, ts: Date.now() });
    localStorage.setItem(VERSION_KEY, JSON.stringify(history.slice(0, 100)));
  } catch {}
}

export function getVersionHistory(): { themeId: string; ts: number; theme?: ZoogelTheme }[] {
  if (typeof window === "undefined") return [];
  try {
    const history: { themeId: string; ts: number }[] = JSON.parse(localStorage.getItem(VERSION_KEY) || "[]");
    return history.map(h => ({ ...h, theme: getThemeById(h.themeId) }));
  } catch { return []; }
}

// ─── AI Suggestions (deterministic AI-like suggestions) ───────────
export function getAIThemeSuggestions(date: Date = new Date()): ZoogelTheme[] {
  const month = date.getMonth() + 1;
  // Suggest themes active in the next 14 days
  const suggestions: ZoogelTheme[] = [];
  for (let i = 1; i <= 14; i++) {
    const d = new Date(date);
    d.setDate(d.getDate() + i);
    const themes = getThemesForDate(d);
    themes.forEach(t => { if (!suggestions.find(s => s.id === t.id)) suggestions.push(t); });
  }
  return suggestions.slice(0, 6);
}

// ─── Calendar Generator ────────────────────────────────────────────
export function generateMonthCalendar(year: number, month: number): { date: string; day: number; themes: ZoogelTheme[]; isToday: boolean }[] {
  const days: { date: string; day: number; themes: ZoogelTheme[]; isToday: boolean }[] = [];
  const daysInMonth = new Date(year, month, 0).getDate();
  const today = new Date();
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month - 1, d);
    const key = formatDate(date);
    const scheduled = getSchedule().find(e => e.date === key);
    let themes = getThemesForDate(date);
    if (scheduled) {
      const scheduledTheme = getThemeById(scheduled.themeId);
      if (scheduledTheme) themes = [scheduledTheme, ...themes.filter(t => t.id !== scheduledTheme.id)];
    }
    days.push({
      date: key,
      day: d,
      themes,
      isToday: formatDate(today) === key,
    });
  }
  return days;
}

// ─── Utils ────────────────────────────────────────────────────────
export function formatDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
