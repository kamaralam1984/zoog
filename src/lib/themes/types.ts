export type ThemeCategory =
  | "national" | "festival" | "sports" | "science_tech"
  | "business_startup" | "global_awareness" | "culture_entertainment"
  | "zoogel_special" | "seasonal" | "default";

export type AnimationEffect =
  | "sparkle" | "fireworks" | "confetti" | "snow" | "bubbles"
  | "stars" | "leaves" | "hearts" | "fire" | "orbit" | "waves"
  | "rain" | "petals" | "balloons" | "none";

export type LogoAnimation =
  | "bounce" | "pulse" | "wave" | "rainbow" | "shimmer"
  | "elastic" | "glow" | "float" | "rotate" | "none";

export interface DateRule {
  type: "fixed" | "range" | "manual" | "approx";
  month?: number;   // 1–12
  day?: number;     // 1–31
  endMonth?: number;
  endDay?: number;
  year?: number;    // for one-off events
}

export interface ThemeGradient {
  from: string;
  via?: string;
  to: string;
}

export interface ThemeAnimation {
  effect: AnimationEffect;
  logoAnimation: LogoAnimation;
  particleCount?: number;
  particleEmojis?: string[];
  duration?: number; // ms, for transitions
}

export interface ZoogelTheme {
  id: string;
  name: string;
  category: ThemeCategory;
  emoji: string;
  tagline: string;
  description: string;
  // Logo letter colors [Z, O1, O2, G, E, L]
  colors: [string, string, string, string, string, string];
  // Visuals
  animation: ThemeAnimation;
  gradient?: ThemeGradient;
  heroImage?: string;       // /public path
  accentColor: string;      // primary accent
  // Scheduling
  dates: DateRule[];
  priority: number;         // 1–10, higher wins on conflicts
  // Metadata
  tags: string[];
  countryCode: string;      // 'IN' | 'GLOBAL' | 'US' etc.
  isActive: boolean;
  requiresApproval: boolean;
  // Analytics (populated at runtime)
  views?: number;
  clicks?: number;
  engagementRate?: number;
}

export interface ThemeScheduleEntry {
  date: string;          // YYYY-MM-DD
  themeId: string;
  isManual: boolean;
  approvedBy?: string;
  createdAt: number;
}

export interface ThemeAnalytics {
  themeId: string;
  date: string;
  views: number;
  clicks: number;
  impressions: number;
  engagementRate: number;
}

export interface ThemeEngineState {
  currentTheme: ZoogelTheme | null;
  todayThemes: ZoogelTheme[];   // all matching today, sorted by priority
  manualOverride: string | null;
  schedule: ThemeScheduleEntry[];
  analytics: Record<string, ThemeAnalytics>;
}

export const DEFAULT_COLORS: [string, string, string, string, string, string] =
  ["#1a73e8", "#ea4335", "#fbbc04", "#1a73e8", "#34a853", "#ea4335"];
