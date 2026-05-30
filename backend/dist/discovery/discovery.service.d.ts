export declare class DiscoveryService {
    private readonly logger;
    discoverCreators(query: string, type?: 'developer' | 'designer' | 'writer' | 'all', page?: number): Promise<{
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
    getTrendingCreators(language?: string): Promise<{
        language: string;
        source: string;
        creators: any;
    } | {
        language: string;
        creators: any[];
        source?: undefined;
    }>;
    discoverAgencies(query: string, page?: number): Promise<{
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
    discoverWebsites(query: string, page?: number): Promise<{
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
    discoverProducts(query: string, page?: number): Promise<{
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
    discoverBrands(query: string, page?: number): Promise<{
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
    discoverLocal(query: string, lat?: number, lon?: number, type?: string): Promise<{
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
    discoverMarketplace(query: string, page?: number): Promise<{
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
