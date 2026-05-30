import { GithubService } from './github.service';
export declare class GithubController {
    private svc;
    constructor(svc: GithubService);
    searchRepos(q: string, sort?: string, page?: number): Promise<{
        query: string;
        sort: string;
        page: number;
        limit: number;
        total: any;
        results: any;
        source: string;
    } | {
        query: string;
        total: number;
        results: any[];
        sort?: undefined;
        page?: undefined;
        limit?: undefined;
        source?: undefined;
    }>;
    trending(lang?: string, since?: string): Promise<{
        query: string;
        sort: string;
        page: number;
        limit: number;
        total: any;
        results: any;
        source: string;
    } | {
        query: string;
        total: number;
        results: any[];
        sort?: undefined;
        page?: undefined;
        limit?: undefined;
        source?: undefined;
    }>;
    searchCode(q: string, page?: number): Promise<{
        query: string;
        page: number;
        total: any;
        results: any;
        source: string;
    } | {
        query: string;
        total: number;
        results: any[];
        page?: undefined;
        source?: undefined;
    }>;
    getRepo(owner: string, repo: string): Promise<{
        name: any;
        description: any;
        url: any;
        stars: any;
        forks: any;
        language: any;
        topics: any;
        license: any;
        createdAt: any;
        updatedAt: any;
        openIssues: any;
        watchers: any;
        source: string;
        error?: undefined;
    } | {
        error: string;
        name?: undefined;
        description?: undefined;
        url?: undefined;
        stars?: undefined;
        forks?: undefined;
        language?: undefined;
        topics?: undefined;
        license?: undefined;
        createdAt?: undefined;
        updatedAt?: undefined;
        openIssues?: undefined;
        watchers?: undefined;
        source?: undefined;
    }>;
}
