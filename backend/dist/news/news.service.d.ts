import { RssService } from '../rss/rss.service';
export declare class NewsService {
    private rssService;
    private readonly logger;
    private gdeltCache;
    private readonly GDELT_TTL;
    constructor(rssService: RssService);
    getNews(category?: string, page?: number, limit?: number): Promise<{
        data: any[];
        total: number;
        page: number;
        limit: number;
        category: string;
        updatedAt: string;
        sources: string[];
    }>;
    getTechnologyNews(page?: number, limit?: number): Promise<{
        data: any[];
        total: number;
        page: number;
        limit: number;
        category: string;
        updatedAt: string;
        sources: string[];
    }>;
    getBusinessNews(page?: number, limit?: number): Promise<{
        data: any[];
        total: number;
        category: string;
        updatedAt: string;
    }>;
    getStartupNews(page?: number, limit?: number): Promise<{
        data: any[];
        total: number;
        page: number;
        limit: number;
        category: string;
        updatedAt: string;
        sources: string[];
    }>;
    getIndiaNews(page?: number, limit?: number): Promise<{
        data: any[];
        total: number;
        category: string;
        updatedAt: string;
    }>;
    getWorldNews(page?: number, limit?: number): Promise<{
        data: any[];
        total: number;
        page: number;
        limit: number;
        category: string;
        updatedAt: string;
        sources: string[];
    }>;
    getSportsNews(page?: number, limit?: number): Promise<{
        data: any[];
        total: number;
        page: number;
        limit: number;
        category: string;
        updatedAt: string;
        sources: string[];
    }>;
    getScienceNews(page?: number, limit?: number): Promise<{
        data: any[];
        total: number;
        page: number;
        limit: number;
        category: string;
        updatedAt: string;
        sources: string[];
    }>;
    getTrending(): Promise<{
        rank: number;
        topic: any;
        category: any;
        source: any;
        change: string;
        searches: string;
        hot: boolean;
    }[]>;
    getByCategory(category: string, page?: number, limit?: number): Promise<{
        data: any[];
        total: number;
        page: number;
        limit: number;
        category: string;
        updatedAt: string;
        sources: string[];
    }>;
    getTopStories(limit?: number): Promise<{
        topStories: any[];
        updatedAt: string;
    }>;
    private fetchGdeltNews;
}
