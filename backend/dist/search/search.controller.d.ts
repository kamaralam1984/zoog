import { SearchService, SearchType } from './search.service';
export declare class SearchController {
    private searchService;
    constructor(searchService: SearchService);
    search(query: string, type?: SearchType, page?: number, limit?: number): Promise<{
        query: string;
        type: string;
        total: any;
        source: string;
        results: any;
    } | {
        query: string;
        type: string;
        total: number;
        results: any[];
        source?: undefined;
    }>;
    suggest(query: string): Promise<string[]>;
    universal(query: string): Promise<{
        query: string;
        research: {
            query: string;
            type: string;
            total: any;
            page: number;
            limit: number;
            source: string;
            results: any;
        } | {
            query: string;
            type: string;
            total: number;
            page: number;
            limit: number;
            results: any[];
            source?: undefined;
        };
        news: {
            query: string;
            type: string;
            total: any;
            source: string;
            results: any;
        } | {
            query: string;
            type: string;
            total: number;
            results: any[];
            source?: undefined;
        };
        code: {
            query: string;
            type: string;
            page: number;
            total: any;
            source: string;
            results: any;
        } | {
            query: string;
            type: string;
            total: number;
            page: number;
            results: any[];
            source?: undefined;
        };
    }>;
}
