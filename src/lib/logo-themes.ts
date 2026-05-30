export interface LogoTheme {
  id: string;
  name: string;
  emoji: string;
  description: string;
  // [Z, O1, O2, G, E, L]
  colors: [string, string, string, string, string, string];
  particles: string[];
  dates: Array<{ startMonth: number; startDay: number; endMonth: number; endDay: number }>;
}

export const DEFAULT_COLORS: [string, string, string, string, string, string] = [
  "#1a73e8", "#ea4335", "#fbbc04", "#1a73e8", "#34a853", "#ea4335",
];

export const LOGO_THEMES: LogoTheme[] = [
  {
    id: "holi",
    name: "Holi",
    emoji: "🎨",
    description: "Festival of Colors",
    colors: ["#FF1493", "#9B59B6", "#FF6B35", "#00BCD4", "#FFD700", "#FF69B4"],
    particles: ["🎨", "🌈", "💦", "🌸", "✨"],
    dates: [{ startMonth: 3, startDay: 1, endMonth: 3, endDay: 15 }],
  },
  {
    id: "diwali",
    name: "Diwali",
    emoji: "🪔",
    description: "Festival of Lights",
    colors: ["#FFD700", "#FF6B00", "#FF4500", "#FFD700", "#FFA500", "#FF6B00"],
    particles: ["🪔", "✨", "🎆", "🌟", "🔥"],
    dates: [{ startMonth: 10, startDay: 20, endMonth: 11, endDay: 20 }],
  },
  {
    id: "eid",
    name: "Eid",
    emoji: "☪️",
    description: "Eid Mubarak",
    colors: ["#2E8B57", "#DAA520", "#2E8B57", "#DAA520", "#2E8B57", "#DAA520"],
    particles: ["☪️", "🌙", "⭐", "🕌", "✨"],
    dates: [], // lunar calendar — manual only
  },
  {
    id: "christmas",
    name: "Christmas",
    emoji: "🎄",
    description: "Merry Christmas",
    colors: ["#C0392B", "#1E8449", "#FFD700", "#C0392B", "#1E8449", "#C0392B"],
    particles: ["🎄", "⭐", "❄️", "🎅", "🎁"],
    dates: [{ startMonth: 12, startDay: 20, endMonth: 12, endDay: 31 }],
  },
  {
    id: "independence-day",
    name: "Independence Day",
    emoji: "🇮🇳",
    description: "Happy Independence Day",
    colors: ["#FF9933", "#138808", "#FF9933", "#000080", "#138808", "#FF9933"],
    particles: ["🇮🇳", "🪅", "🎊", "🎺", "✨"],
    dates: [{ startMonth: 8, startDay: 13, endMonth: 8, endDay: 16 }],
  },
  {
    id: "republic-day",
    name: "Republic Day",
    emoji: "🎖️",
    description: "Happy Republic Day",
    colors: ["#FF9933", "#000080", "#138808", "#FF9933", "#138808", "#FF9933"],
    particles: ["🇮🇳", "🎺", "✨", "🎊", "🎖️"],
    dates: [{ startMonth: 1, startDay: 24, endMonth: 1, endDay: 27 }],
  },
  {
    id: "teachers-day",
    name: "Teachers Day",
    emoji: "🎓",
    description: "Happy Teachers Day",
    colors: ["#1565C0", "#F9A825", "#1565C0", "#F9A825", "#1565C0", "#F9A825"],
    particles: ["🎓", "📚", "✏️", "🍎", "🌟"],
    dates: [{ startMonth: 9, startDay: 4, endMonth: 9, endDay: 6 }],
  },
  {
    id: "childrens-day",
    name: "Children's Day",
    emoji: "🎈",
    description: "Happy Children's Day",
    colors: ["#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF", "#FF6B6B", "#C77DFF"],
    particles: ["🎈", "🎠", "🎊", "🦄", "🌈"],
    dates: [{ startMonth: 11, startDay: 13, endMonth: 11, endDay: 15 }],
  },
  {
    id: "ipl",
    name: "IPL",
    emoji: "🏏",
    description: "IPL Season",
    colors: ["#FF6B00", "#003B8E", "#7B2D8B", "#FF6B00", "#003B8E", "#FF6B00"],
    particles: ["🏏", "🌟", "🔥", "🏆", "⚡"],
    dates: [{ startMonth: 3, startDay: 20, endMonth: 5, endDay: 31 }],
  },
  {
    id: "cricket-world-cup",
    name: "Cricket World Cup",
    emoji: "🏆",
    description: "Cricket World Cup",
    colors: ["#003366", "#1a73e8", "#FF9933", "#003366", "#FF9933", "#003366"],
    particles: ["🏏", "🏆", "🇮🇳", "🌟", "🎉"],
    dates: [], // quadrennial — manual only
  },
  {
    id: "olympics",
    name: "Olympics",
    emoji: "🏅",
    description: "Olympic Games",
    colors: ["#0085C7", "#F4C300", "#000000", "#009F3D", "#DF0024", "#0085C7"],
    particles: ["🏅", "🔥", "🌟", "🏆", "🎖️"],
    dates: [], // quadrennial — manual only
  },
  {
    id: "isro-events",
    name: "ISRO Events",
    emoji: "🚀",
    description: "ISRO Space Mission",
    colors: ["#0B3D91", "#8B5CF6", "#0B3D91", "#8B5CF6", "#60A5FA", "#0B3D91"],
    particles: ["🚀", "🛸", "⭐", "🌌", "🌠"],
    dates: [{ startMonth: 7, startDay: 14, endMonth: 7, endDay: 16 }],
  },
  {
    id: "moon-mission",
    name: "Moon Mission",
    emoji: "🌕",
    description: "Lunar Discovery",
    colors: ["#9E9E9E", "#BDBDBD", "#757575", "#9E9E9E", "#EEEEEE", "#757575"],
    particles: ["🌕", "🚀", "⭐", "🌌", "🌠"],
    dates: [{ startMonth: 8, startDay: 23, endMonth: 8, endDay: 25 }],
  },
  {
    id: "technology-events",
    name: "Technology Events",
    emoji: "💻",
    description: "Tech Innovation",
    colors: ["#0091EA", "#6200EA", "#00BFA5", "#0091EA", "#6200EA", "#00BFA5"],
    particles: ["💻", "🤖", "⚡", "🔮", "🌐"],
    dates: [{ startMonth: 5, startDay: 14, endMonth: 5, endDay: 16 }],
  },
  {
    id: "startup-events",
    name: "Startup Events",
    emoji: "🦄",
    description: "Startup India",
    colors: ["#7B2FBE", "#FF6B35", "#00BFA5", "#7B2FBE", "#FF6B35", "#7B2FBE"],
    particles: ["🦄", "💡", "🚀", "📈", "💰"],
    dates: [{ startMonth: 1, startDay: 16, endMonth: 1, endDay: 18 }],
  },
];

export function getActiveTheme(date: Date = new Date()): LogoTheme | null {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const cur = month * 100 + day;

  for (const theme of LOGO_THEMES) {
    for (const r of theme.dates) {
      const start = r.startMonth * 100 + r.startDay;
      const end = r.endMonth * 100 + r.endDay;
      if (start <= end) {
        if (cur >= start && cur <= end) return theme;
      } else {
        if (cur >= start || cur <= end) return theme;
      }
    }
  }
  return null;
}

export function getThemeById(id: string): LogoTheme | undefined {
  return LOGO_THEMES.find((t) => t.id === id);
}
