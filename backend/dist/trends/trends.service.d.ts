export declare class TrendsService {
    private readonly logger;
    private cache;
    private readonly TTL;
    private cached;
    private setCache;
    getTrending(period?: string): Promise<any>;
    getTechnologyTrends(): Promise<any>;
    getStartupTrends(): Promise<any>;
    getGlobalTrends(): Promise<any>;
    getIndiaTrends(): Promise<any>;
    getMarketTrends(): Promise<any>;
    getByCategory(category: string): Promise<any>;
    private fetchGdeltTrends;
    private fetchGithubTrending;
}
