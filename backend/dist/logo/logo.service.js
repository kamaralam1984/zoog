"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var LogoService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogoService = void 0;
const common_1 = require("@nestjs/common");
const DEFAULT_COLORS = ['#1a73e8', '#ea4335', '#fbbc04', '#1a73e8', '#34a853', '#ea4335'];
const ALL_THEMES = [
    {
        id: 'holi', name: 'Holi', emoji: '🎨', priority: 10,
        description: 'Festival of Colors — Happy Holi!',
        letterColors: ['#FF0080', '#FF6600', '#FFD700', '#00CC44', '#0088FF', '#CC00FF'],
        overlay: ['🎨', '🌈', '💜', '🟡', '🔵', '🟢', '🔴'],
        bgGlow: '#FF9933', animation: 'sparkle',
        dateCheck: (m, d) => m === 3 && d >= 24 && d <= 27,
    },
    {
        id: 'diwali', name: 'Diwali', emoji: '🪔', priority: 10,
        description: 'Festival of Lights — Happy Diwali!',
        letterColors: ['#FFD700', '#FF6600', '#FFB300', '#FF4500', '#FFA500', '#FF6600'],
        overlay: ['🪔', '✨', '🌟', '💫', '🎆', '🎇'],
        bgGlow: '#FF8C00', animation: 'sparkle',
        dateCheck: (m, d) => (m === 10 && d >= 28) || (m === 11 && d <= 4),
    },
    {
        id: 'eid', name: 'Eid Mubarak', emoji: '🌙', priority: 10,
        description: 'Eid Mubarak — Celebrating Eid!',
        letterColors: ['#00873E', '#C9A84C', '#006B3C', '#C9A84C', '#00873E', '#C9A84C'],
        overlay: ['🌙', '⭐', '✨', '🌟', '🕌'],
        bgGlow: '#006B3C', animation: 'pulse',
        dateCheck: (m, d) => (m === 3 && d >= 29) || (m === 4 && d <= 2),
    },
    {
        id: 'christmas', name: 'Christmas', emoji: '🎄', priority: 10,
        description: 'Merry Christmas & Happy New Year!',
        letterColors: ['#CC0000', '#00AA00', '#CC0000', '#00AA00', '#CC0000', '#00AA00'],
        overlay: ['🎄', '⭐', '🎅', '❄️', '🦌', '🎁'],
        bgGlow: '#CC0000', animation: 'sparkle',
        dateCheck: (m, d) => m === 12 && d >= 24 && d <= 26,
    },
    {
        id: 'independence', name: 'Independence Day', emoji: '🇮🇳', priority: 11,
        description: 'Happy Independence Day! Jai Hind! 🇮🇳',
        letterColors: ['#FF9933', '#FFFFFF', '#138808', '#000080', '#FF9933', '#138808'],
        overlay: ['🇮🇳', '🎆', '✨', '🌟', '🎉'],
        bgGlow: '#FF9933', animation: 'pulse',
        dateCheck: (m, d) => m === 8 && d === 15,
    },
    {
        id: 'republic', name: 'Republic Day', emoji: '🇮🇳', priority: 11,
        description: 'Happy Republic Day! Jai Hind! 🇮🇳',
        letterColors: ['#FF9933', '#FFFFFF', '#138808', '#000080', '#FF9933', '#138808'],
        overlay: ['🇮🇳', '🎺', '✨', '🌟', '🎉'],
        bgGlow: '#138808', animation: 'pulse',
        dateCheck: (m, d) => m === 1 && d === 26,
    },
    {
        id: 'teachers', name: "Teacher's Day", emoji: '🍎', priority: 8,
        description: "Happy Teacher's Day! Saluting our Gurus 🙏",
        letterColors: ['#CC0000', '#FFD700', '#CC0000', '#4CAF50', '#CC0000', '#FFD700'],
        overlay: ['🍎', '📚', '✏️', '🎓', '🙏'],
        bgGlow: '#CC0000', animation: 'none',
        dateCheck: (m, d) => m === 9 && d === 5,
    },
    {
        id: 'children', name: "Children's Day", emoji: '👧', priority: 8,
        description: "Happy Children's Day! 🧒",
        letterColors: ['#FF1493', '#FF8C00', '#00BFFF', '#FF1493', '#32CD32', '#FF8C00'],
        overlay: ['🎈', '🧩', '🎠', '🌈', '⭐', '🎉'],
        bgGlow: '#FF1493', animation: 'float',
        dateCheck: (m, d) => m === 11 && d === 14,
    },
    {
        id: 'newyear', name: 'New Year', emoji: '🎆', priority: 12,
        description: 'Happy New Year! 🎆',
        letterColors: ['#FFD700', '#FF69B4', '#00CED1', '#FFD700', '#FF69B4', '#00CED1'],
        overlay: ['🎆', '🎇', '🥂', '✨', '🎉', '🌟'],
        bgGlow: '#FFD700', animation: 'sparkle',
        dateCheck: (m, d) => m === 1 && d === 1,
    },
    {
        id: 'ipl', name: 'IPL Season', emoji: '🏏', priority: 7,
        description: 'IPL Season is Live! 🏏',
        letterColors: ['#FF6600', '#004BA0', '#FF6600', '#004BA0', '#FF6600', '#004BA0'],
        overlay: ['🏏', '🏟️', '🔥', '⚡', '🎉'],
        bgGlow: '#FF6600', animation: 'pulse',
        dateCheck: (m, d) => (m >= 3 && m <= 5),
    },
    {
        id: 'cricket-wc', name: 'Cricket World Cup', emoji: '🏆', priority: 9,
        description: 'Cricket World Cup! Come on India! 🇮🇳',
        letterColors: ['#003366', '#FFD700', '#003366', '#FFFFFF', '#003366', '#FFD700'],
        overlay: ['🏆', '🏏', '🇮🇳', '🌟', '🎉'],
        bgGlow: '#003366', animation: 'sparkle',
        dateCheck: (m, d) => false,
    },
    {
        id: 'olympics', name: 'Olympics', emoji: '🏅', priority: 9,
        description: 'Olympic Games! Go India! 🏅',
        letterColors: ['#0085C7', '#F4C300', '#000000', '#009F3D', '#DF0024', '#0085C7'],
        overlay: ['🏅', '🥇', '🏆', '🎽', '🌍'],
        bgGlow: '#0085C7', animation: 'pulse',
        dateCheck: (m, d) => false,
    },
    {
        id: 'isro', name: 'ISRO Mission', emoji: '🚀', priority: 9,
        description: 'ISRO Mission Live! Jai Vigyan! 🚀',
        letterColors: ['#003380', '#FF6B00', '#003380', '#FFFFFF', '#003380', '#FF6B00'],
        overlay: ['🚀', '🛸', '⭐', '🌌', '🔭'],
        bgGlow: '#003380', animation: 'float',
        dateCheck: (m, d) => false,
    },
    {
        id: 'moon', name: 'Moon Mission', emoji: '🌕', priority: 9,
        description: 'Chandrayaan Mission! India on the Moon! 🌕',
        letterColors: ['#C0C0C0', '#808080', '#C0C0C0', '#FFFFF0', '#808080', '#C0C0C0'],
        overlay: ['🌕', '🚀', '⭐', '🌌', '🛸'],
        bgGlow: '#808080', animation: 'float',
        dateCheck: (m, d) => false,
    },
    {
        id: 'tech-event', name: 'Tech Event', emoji: '💻', priority: 6,
        description: 'Technology Celebration Day! 💻',
        letterColors: ['#00BCD4', '#4CAF50', '#00BCD4', '#1976D2', '#4CAF50', '#00BCD4'],
        overlay: ['💻', '🤖', '⚡', '🔬', '🌐'],
        bgGlow: '#00BCD4', animation: 'none',
        dateCheck: (m, d) => false,
    },
    {
        id: 'startup-event', name: 'Startup Event', emoji: '🚀', priority: 6,
        description: 'Celebrating India\'s Startup Ecosystem! 🦄',
        letterColors: ['#7C4DFF', '#FF6D00', '#7C4DFF', '#FFFFFF', '#FF6D00', '#7C4DFF'],
        overlay: ['🚀', '💡', '🦄', '⚡', '💰'],
        bgGlow: '#7C4DFF', animation: 'pulse',
        dateCheck: (m, d) => false,
    },
];
const DEFAULT_THEME = {
    id: 'default', name: 'Default', emoji: '🌍', description: 'Zoogel default theme',
    letterColors: DEFAULT_COLORS,
    overlay: [], bgGlow: undefined, animation: 'none',
    priority: 0, active: true,
};
let LogoService = LogoService_1 = class LogoService {
    constructor() {
        this.logger = new common_1.Logger(LogoService_1.name);
        this.manualTheme = null;
        this.themeAnalytics = {};
    }
    getActiveTheme(now) {
        const date = now || new Date();
        const m = date.getMonth() + 1;
        const d = date.getDate();
        if (this.manualTheme) {
            const manual = ALL_THEMES.find(t => t.id === this.manualTheme);
            if (manual) {
                const { dateCheck, ...rest } = manual;
                this.trackTheme(manual.id);
                return { ...rest, active: true };
            }
        }
        const matching = ALL_THEMES
            .filter(t => t.dateCheck(m, d))
            .sort((a, b) => b.priority - a.priority);
        if (matching.length > 0) {
            const { dateCheck, ...theme } = matching[0];
            this.trackTheme(theme.id);
            this.logger.log(`Active logo theme: ${theme.name}`);
            return { ...theme, active: true };
        }
        return DEFAULT_THEME;
    }
    getAllThemes() {
        const date = new Date();
        const m = date.getMonth() + 1;
        const d = date.getDate();
        return ALL_THEMES.map(({ dateCheck, ...t }) => ({
            ...t,
            active: t.id === this.manualTheme || dateCheck(m, d),
            isToday: dateCheck(m, d),
        }));
    }
    setManualTheme(id) {
        this.manualTheme = id;
        return { success: true, activeTheme: id, message: id ? `Theme set to ${id}` : 'Reverted to auto' };
    }
    previewTheme(id) {
        const found = ALL_THEMES.find(t => t.id === id);
        if (!found)
            return null;
        const { dateCheck, ...rest } = found;
        return { ...rest, active: false };
    }
    getAnalytics() {
        return {
            currentTheme: this.getActiveTheme().id,
            manualOverride: this.manualTheme,
            themeCounts: this.themeAnalytics,
            totalThemes: ALL_THEMES.length + 1,
            upcomingThemes: this.getUpcomingThemes(),
        };
    }
    getUpcomingThemes() {
        const upcoming = [];
        for (let offset = 1; offset <= 30; offset++) {
            const future = new Date();
            future.setDate(future.getDate() + offset);
            const m = future.getMonth() + 1;
            const d = future.getDate();
            const match = ALL_THEMES.find(t => t.dateCheck(m, d));
            if (match) {
                upcoming.push({ theme: match.name, date: future.toDateString(), daysAway: offset });
            }
        }
        return upcoming.slice(0, 5);
    }
    trackTheme(id) {
        this.themeAnalytics[id] = (this.themeAnalytics[id] || 0) + 1;
    }
};
exports.LogoService = LogoService;
exports.LogoService = LogoService = LogoService_1 = __decorate([
    (0, common_1.Injectable)()
], LogoService);
//# sourceMappingURL=logo.service.js.map