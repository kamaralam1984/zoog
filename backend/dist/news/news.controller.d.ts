import { NewsService } from './news.service';
export declare class NewsController {
    private newsService;
    constructor(newsService: NewsService);
    getNews(category?: string, page?: number, limit?: number): Promise<{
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
    topStories(limit?: number): Promise<{
        topStories: any[];
        updatedAt: string;
    }>;
    technology(page?: number): Promise<{
        data: any[];
        total: number;
        page: number;
        limit: number;
        category: string;
        updatedAt: string;
        sources: string[];
    }>;
    business(page?: number): Promise<{
        data: any[];
        total: number;
        category: string;
        updatedAt: string;
    }>;
    startups(page?: number): Promise<{
        data: any[];
        total: number;
        page: number;
        limit: number;
        category: string;
        updatedAt: string;
        sources: string[];
    }>;
    india(page?: number): Promise<{
        data: any[];
        total: number;
        category: string;
        updatedAt: string;
    }>;
    world(page?: number): Promise<{
        data: any[];
        total: number;
        page: number;
        limit: number;
        category: string;
        updatedAt: string;
        sources: string[];
    }>;
    sports(page?: number): Promise<{
        data: any[];
        total: number;
        page: number;
        limit: number;
        category: string;
        updatedAt: string;
        sources: string[];
    }>;
    science(page?: number): Promise<{
        data: any[];
        total: number;
        page: number;
        limit: number;
        category: string;
        updatedAt: string;
        sources: string[];
    }>;
    getByCategory(cat: string, page?: number, limit?: number): Promise<{
        data: any[];
        total: number;
        page: number;
        limit: number;
        category: string;
        updatedAt: string;
        sources: string[];
    }>;
}
