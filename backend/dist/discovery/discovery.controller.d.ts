import { DiscoveryService } from './discovery.service';
export declare class DiscoveryController {
    private svc;
    constructor(svc: DiscoveryService);
    creators(q?: string, type?: any, page?: number): Promise<{
        query: string;
        type: "developer" | "all" | "designer" | "writer";
        total: any;
        page: number;
        source: string;
        creators: {
            id: any;
            login: any;
            name: any;
            avatar: any;
            url: any;
            bio: any;
            location: any;
            followers: any;
            following: any;
            repos: any;
            type: any;
            company: any;
            blog: any;
            twitter: any;
        }[];
        error?: undefined;
    } | {
        query: string;
        type: "developer" | "all" | "designer" | "writer";
        total: number;
        page: number;
        creators: any[];
        error: string;
        source?: undefined;
    }>;
    trendingCreators(lang?: string): Promise<{
        language: string;
        source: string;
        creators: any;
    } | {
        language: string;
        creators: any[];
        source?: undefined;
    }>;
    agencies(q?: string, page?: number): Promise<{
        query: string;
        page: number;
        source: string;
        agencies: any;
    } | {
        query: string;
        page: number;
        agencies: any[];
        source?: undefined;
    }>;
    websites(q: string, page?: number): Promise<{
        query: string;
        page: number;
        source: string;
        websites: {
            url: string;
            timestamp: string;
            status: string;
            domain: string;
            title: string;
            snippet: string;
        }[];
    } | {
        query: string;
        page: number;
        websites: any[];
        source?: undefined;
    }>;
    products(q?: string, page?: number): Promise<{
        query: string;
        page: number;
        total: any;
        source: string;
        products: any;
    } | {
        query: string;
        page: number;
        total: number;
        products: any[];
        source?: undefined;
    }>;
    brands(q: string, page?: number): Promise<{
        query: string;
        page: number;
        source: string;
        brands: any;
    } | {
        query: string;
        page: number;
        brands: any[];
        source?: undefined;
    }>;
    local(q: string, lat?: number, lon?: number, type?: string): Promise<{
        query: string;
        type: string;
        source: string;
        places: any;
    } | {
        query: string;
        type: string;
        places: any[];
        source?: undefined;
    }>;
    marketplace(q?: string, page?: number): Promise<{
        query: string;
        page: number;
        source: string;
        items: any[];
    } | {
        query: string;
        page: number;
        items: any[];
        source?: undefined;
    }>;
}
