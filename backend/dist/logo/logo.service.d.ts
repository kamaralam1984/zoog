export interface LogoTheme {
    id: string;
    name: string;
    emoji: string;
    description: string;
    letterColors: string[];
    overlay: string[];
    bgGlow?: string;
    animation?: string;
    priority: number;
    active: boolean;
}
export declare class LogoService {
    private readonly logger;
    private manualTheme;
    private themeAnalytics;
    getActiveTheme(now?: Date): LogoTheme;
    getAllThemes(): (LogoTheme & {
        isToday: boolean;
    })[];
    setManualTheme(id: string | null): {
        success: boolean;
        activeTheme: string;
        message: string;
    };
    previewTheme(id: string): LogoTheme | null;
    getAnalytics(): {
        currentTheme: string;
        manualOverride: string;
        themeCounts: Record<string, number>;
        totalThemes: number;
        upcomingThemes: any[];
    };
    private getUpcomingThemes;
    private trackTheme;
}
