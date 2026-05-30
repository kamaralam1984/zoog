import { ConfigService } from '@nestjs/config';
import { OpenSearchService } from '../opensearch/opensearch.service';
export type SearchType = 'web' | 'news' | 'images' | 'videos' | 'research' | 'code' | 'jobs' | 'business' | 'startups' | 'software' | 'local' | 'pdf' | 'document' | 'shopping' | 'government' | 'creator';
export declare class SearchService {
    private config;
    private opensearch;
    private readonly logger;
    private readonly BASE;
    constructor(config: ConfigService, opensearch: OpenSearchService);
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
    private searchResearch;
    private searchGdeltNews;
    private searchCode;
    private searchImages;
    private fallbackImages;
    private searchVideos;
    private searchJobs;
    private searchBusiness;
    private searchStartups;
    private searchSoftware;
    private searchLocal;
    private searchPdf;
    private searchDocuments;
    private searchShopping;
    private searchGovernment;
    private searchCreators;
    private searchWeb;
    getSuggestions(query: string): Promise<string[]>;
    universalSearch(query: string): Promise<{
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
