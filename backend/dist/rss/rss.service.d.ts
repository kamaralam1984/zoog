export interface RssItem {
    title: string;
    link: string;
    description: string;
    pubDate: string;
    category: string;
    source: string;
    score?: number;
}
export declare class RssService {
    private readonly logger;
    private cache;
    private readonly TTL;
    fetchFeed(feedUrl: string, feedName: string, category: string, credibility?: number): Promise<RssItem[]>;
    parseRss(xml: string, source: string, defaultCategory: string, credibility?: number): RssItem[];
    private extractTag;
    getAllNews(category?: string): Promise<any>;
    getFeedList(): {
        name: string;
        category: string;
        credibility: number;
    }[];
    getCategories(): string[];
}
